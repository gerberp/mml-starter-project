# AGENTS.md

## Cursor Cloud specific instructions

This is the **MML Starter Project**: a single Node.js/Express service that serves a live
[MML](https://mml.io/) document (`src/mml-document.html`) over a WebSocket and hot-reloads it when
the file changes (via `chokidar`). There is no separate frontend build — the browser client and
overlay UI are served from `node_modules`.

### Running

- Start the server with `npm start` (see `package.json`; runs `node ./src/index.js`). It listens on
  `http://localhost:8080` (override with the `PORT` env var). There is no separate dev/watch
  command — the running server already hot-reloads `src/mml-document.html` on edit.
- Open `http://localhost:8080` in a browser to see the 3D scene (a clickable dice with uptime /
  connected-clients / dice-click labels). This is a WebGL scene, so verify it in a real browser
  rather than via `curl`.

### Testing / linting / building

- There are **no automated tests, no lint script, and no build step** in this repo. `npm test` is
  not defined. Formatting is governed by `.prettierrc` (Prettier), but Prettier is not installed as
  a dependency, so run it via `npx prettier` if needed.
- Validate changes by running the server and loading the page in a browser.

### Notes / gotchas

- `.nvmrc` pins Node `v18.16.0`, but the app runs fine on the Node version present in this
  environment (Node 22). No version manager switch is required.
- The `DISABLE_SERVER=true` env var makes `/` return a placeholder message instead of the scene;
  leave it unset for normal development.
