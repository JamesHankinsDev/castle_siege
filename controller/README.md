# castle-siege — controller

Phone controller UI built with **Vite 5** and **React 18**.

## Responsibilities

- Provides a touch-friendly UI that players open on their phones.
- Sends directional input (d-pad / joystick) to the game server via Socket.IO.
- Designed for portrait mobile browsers; the desktop view is handled by the `client` package.

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start Vite dev server with HMR |
| `npm run build` | Production bundle → `dist/` |
| `npm run preview` | Serve the production build locally |

## Key files

| Path | Description |
|------|-------------|
| `index.html` | HTML entry point |
| `src/main.jsx` | React root mount |
| `src/App.jsx` | Top-level component with Socket.IO connection |
| `src/components/DPad.jsx` | Directional pad component |
| `vite.config.js` | Vite + React plugin configuration |

## Environment variables

Create a `.env` file (or set them in your deployment environment):

| Variable | Default | Description |
|----------|---------|-------------|
| `VITE_SOCKET_URL` | `http://localhost:3001` | URL of the game server |
