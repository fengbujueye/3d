# 3d

An interactive 3D scene built with [Three.js](https://threejs.org/) and [Vite](https://vitejs.dev/).

The app renders a lit 3D object with orbit controls and a small control panel to
switch shapes, change color, adjust rotation speed, and toggle wireframe.

## Requirements

- Node.js 20+ (developed on Node 22)
- npm 10+

## Getting started

```bash
npm install      # install dependencies
npm run dev      # start the dev server on http://localhost:5173
```

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite dev server (host `0.0.0.0`, port `5173`). |
| `npm run build` | Produce a production build in `dist/`. |
| `npm run preview` | Serve the production build on port `4173`. |

## Project structure

```
index.html        # entry HTML with the canvas and control panel
src/main.js        # Three.js scene, lighting, controls, and UI wiring
src/style.css      # UI styling
vite.config.js     # Vite dev/preview server config
```
