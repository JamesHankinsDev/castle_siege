# castle-siege — client

Desktop game view built with **Vite 5** and **Phaser 3**.

## Responsibilities

- Renders the game world (castle, siege units, battlefield) via Phaser 3.
- Connects to the game server over Socket.IO to receive authoritative state updates.
- Runs full-screen in a desktop browser; phones use the `controller` package instead.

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
| `src/main.js` | Phaser game config and scene bootstrap |
| `src/scenes/GameScene.js` | Main gameplay scene |
| `vite.config.js` | Vite configuration |

## Environment variables

Create a `.env` file (or set them in your deployment environment):

| Variable | Default | Description |
|----------|---------|-------------|
| `VITE_SOCKET_URL` | `http://localhost:3001` | URL of the game server |
