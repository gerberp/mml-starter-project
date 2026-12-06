# MML Starter Project

This project is an example of a server that serves a live
[MML (Metaverse Markup Language)](https://mml.io/) document via a WebSocket and reloads it live
during editing. It can be easily deployed to environments that support Node.js and expose ports to
the internet.

The included [mml-document.html](/src/mml-document.html) is the perfect starting point as you
discover MML and start experimenting with your own creations. To dive deeper, please see the
[MML documentation](https://mml.io/docs).

## Run on CodeSandbox

Click the button below to create a new sandbox on CodeSandbox.io.

[![Edit mml-starter-project on CodeSandbox](https://codesandbox.io/static/img/play-codesandbox.svg)](https://mml.io/redirects/mml-starter-project-codesandbox)

Once your sandbox is initialized, select the 'start: 8080' tab to view the running document as
pictured below:

<img src="https://raw.githubusercontent.com/mml-io/mml-starter-project/main/CodeSandbox.jpg" width="500">

## Run on Glitch

Click the button to create a new sandbox on Glitch.com

[![Remix on Glitch](https://cdn.glitch.me/2703baf2-b643-4da7-ab91-7ee2a2d00b5b%2Fremix-button-v2.svg)](https://glitch.com/edit/#!/remix/skitter-rebel-primrose)

Once your sandbox is initialized, select the preview button at the bottom and you will see the running document as
pictured below:

<img src="https://raw.githubusercontent.com/mml-io/mml-starter-project/main/CodeSandbox.jpg" width="500">

## Running locally

From the repository root, use the Node.js version in `.nvmrc` and install the locked dependencies.

```bash
npm ci
npm start
```

| Preview | Browser | MML WebSocket | Scene file |
| --- | --- | --- | --- |
| Dice demonstration | [Open dice](http://localhost:8080/) | `ws://localhost:8080/` | [mml-document.html](src/mml-document.html) |
| Otherside neon cave bedroom | [Open room](http://localhost:8080/room) | `ws://localhost:8080/room` | [neon-cave-room.html](src/neon-cave-room.html) |

Open both previews in separate tabs. Click the die and check that the click counter advances.
In the room, hold the mouse button and drag to look around. While holding it, use W/A/S/D to fly,
Space to rise and left Shift to descend. Save an edit to the room scene to see it reload
in the room tab while the dice session continues.

The server defaults to port 8080. To use another port, set `PORT` before running `npm start`
and use that port for both URLs. Leave `DISABLE_SERVER` unset when previewing the scenes.

## Neon cave bedroom

The room is a new reconstruction of the September 5 Otherside neon cave bedroom concept. Its
layout, furnishings, and robot were modeled for this preview. The original MML and the reference
named `Neon Cave Bedroom with MML Robot.png` were unavailable. This screenshot shows the running scene.

![The room preview with a magenta-lit bed, a cyan-lit workstation and the MML robot](docs/neon-cave-preview.jpg)

Edit `src/neon-cave-room.html` to adjust the lights or move the robot. The scene loads three local
models from `assets/`. The cave shell is in `neon-cave.glb`, the bed and workstation are in
`cave-furnishings.glb`, and the companion is in `mml-robot.glb`. Refresh the browser after
replacing a model file.

## Sharing your creation

If you're running the project on CodeSandbox, simply click the blue 'Share' button and copy the
provided URL.

If you're running it locally, you'll need to expose the server to the internet first so that others
can connect. This can be achieved by creating a tunnel using a tool such as
[ngrok](https://ngrok.com).

## Trying out your Creations

You can also try your creations in [The Construct](https://construct.msquared.io/collection) by adding the object's `wss://` address to your collection. Once you have the object in your collection, visit the "The Construct" through the [Events](https://construct.msquared.io/) page. Once in the world, approach a special plinth to spawn your creation.
