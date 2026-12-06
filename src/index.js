import fs from "fs";
import path from "path";
import url from "url";
import cors from "cors";
import chokidar from "chokidar";
import express, { static as expressStatic } from "express";
import enableWs from "express-ws";

import { EditableNetworkedDOM, LocalObservableDOMFactory } from "networked-dom-server";

const dirname = url.fileURLToPath(new URL(".", import.meta.url));

// Set up server port
const port = process.env.PORT || 8080;

const { app } = enableWs(express());
app.enable("trust proxy");

function serveScene(route, fileName, title) {
  const filePath = path.resolve(dirname, fileName);
  const scene = new EditableNetworkedDOM(url.pathToFileURL(filePath).href, LocalObservableDOMFactory);
  const reload = () => scene.load(fs.readFileSync(filePath, "utf8"));
  reload();
  chokidar.watch(filePath, { awaitWriteFinish: { stabilityThreshold: 100 } }).on("change", reload);

  app.ws(route, (ws) => {
    scene.addWebSocket(ws);
    ws.on("close", () => scene.removeWebSocket(ws));
  });

  app.get(route, (_req, res) => {
    if (process.env.DISABLE_SERVER === "true") {
      res.send(`Please click the 'Fork' button to create your sandbox.`);
      return;
    }

    res.send(`<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>${title}</title>
    <style>html, body { height: 100%; margin: 0; }</style>
    <script>
      // The preview and overlay share the public URL seen by the browser, including behind a proxy.
      window.CLIENT_PATH = window.WEBSOCKET_PATH = "${route}";
      const socketUrl = new URL(window.WEBSOCKET_PATH, location.origin);
      socketUrl.protocol = location.protocol === "https:" ? "wss:" : "ws:";
      const clientUrl = new URL("/client/index.js", location.origin);
      clientUrl.searchParams.set("websocketUrl", socketUrl.href);
      if (window.CLIENT_PATH === "/room") {
        clientUrl.searchParams.set("defineGlobals", "true");
        window.addEventListener("DOMContentLoaded", () => {
          // The client exposes its scene just before appending the renderer to the page.
          const observer = new MutationObserver(() => {
            const scene = window["mml-web-client"]?.mmlScene;
            if (!scene) return;
            observer.disconnect();
            const camera = scene.getCamera();
            camera.position.set(2.35, 2.9, 7.6);
            camera.lookAt(-0.2, 1.6, -1.25);
            camera.fov = 61;
            camera.updateProjectionMatrix();
          });
          observer.observe(document.body, { childList: true });
        });
      }
      const client = document.createElement("script");
      client.src = clientUrl.href;
      document.head.append(client);
    </script>
    <script src="/overlay/index.js"></script>
  </head>
  <body></body>
</html>`);
  });
}

serveScene("/", "mml-document.html", "MML Dice");
serveScene("/room", "neon-cave-room.html", "Otherside Neon Cave Bedroom");

// Serve mml-web-client
app.use(
  "/client/",
  expressStatic(path.resolve(dirname, "../node_modules/mml-web-client/build/")),
);

// Serve assets with CORS allowing all origins
app.use("/assets/", cors(), expressStatic(path.resolve(dirname, "../assets/")));

// Serve starter project overlay UI
app.use(
  "/overlay/",
  expressStatic(
    path.resolve(dirname, "../node_modules/@mml-io/mml-starter-project-overlay/dist/"),
  ),
);

// Start listening on specified port
console.log("Listening on port", port);
app.listen(port);
