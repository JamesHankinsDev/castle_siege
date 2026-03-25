# castle-siege — server

Node.js game server built with **Express** and **Socket.IO 4**.

## Responsibilities

- Hosts the authoritative game state (player positions, siege events, scores).
- Accepts WebSocket connections from both the desktop `client` (spectator/player view) and the `controller` (phone input).
- Broadcasts real-time game events to all connected sockets.

## Scripts

| Command | Description |
|---------|-------------|
| `npm start` | Run the server with plain `node` |
| `npm run dev` | Run with `nodemon` for auto-restart on file changes |

## Environment variables

Copy `/.env.example` to `.env` at the **repo root** (or `server/.env`) and adjust as needed:

| Variable | Default | Description |
|----------|---------|-------------|
| `SOCKET_PORT` | `3001` | Port the Socket.IO / HTTP server listens on |

## Entry point

`src/index.js` — creates the Express app, attaches Socket.IO, and starts listening.
