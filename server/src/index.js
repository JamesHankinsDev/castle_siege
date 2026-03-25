import 'dotenv/config';
import express from 'express';
import { createServer } from 'http';
import { Server } from 'socket.io';
import cors from 'cors';

const PORT = process.env.SOCKET_PORT ?? 3001;

const app = express();
app.use(cors());
app.use(express.json());

const httpServer = createServer(app);
const io = new Server(httpServer, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST'],
  },
});

// --- Game state ---------------------------------------------------------

const gameState = {
  players: {},
};

// --- Socket events ------------------------------------------------------

io.on('connection', (socket) => {
  console.log(`[socket] connected: ${socket.id}`);

  gameState.players[socket.id] = { id: socket.id, x: 0, y: 0 };
  io.emit('game:state', gameState);

  socket.on('player:input', (input) => {
    const player = gameState.players[socket.id];
    if (!player) return;
    // Apply input — expand this as your game grows.
    if (typeof input.x === 'number') player.x = input.x;
    if (typeof input.y === 'number') player.y = input.y;
    io.emit('game:state', gameState);
  });

  socket.on('disconnect', () => {
    console.log(`[socket] disconnected: ${socket.id}`);
    delete gameState.players[socket.id];
    io.emit('game:state', gameState);
  });
});

// --- HTTP health check --------------------------------------------------

app.get('/health', (_req, res) => res.json({ status: 'ok' }));

// --- Start --------------------------------------------------------------

httpServer.listen(PORT, () => {
  console.log(`Castle Siege server listening on port ${PORT}`);
});
