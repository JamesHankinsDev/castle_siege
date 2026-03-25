import { Scene } from 'phaser';
import { io } from 'socket.io-client';

const SOCKET_URL = import.meta.env.VITE_SOCKET_URL ?? 'http://localhost:3001';

export class GameScene extends Scene {
  constructor() {
    super({ key: 'GameScene' });
    this.socket = null;
    this.playerSprites = {};
  }

  create() {
    this.add
      .text(20, 20, 'Castle Siege', { fontSize: '24px', color: '#ffffff' })
      .setDepth(10);

    this.socket = io(SOCKET_URL);

    this.socket.on('game:state', (state) => {
      this.syncPlayers(state.players);
    });
  }

  syncPlayers(players) {
    // Remove sprites for disconnected players.
    for (const id of Object.keys(this.playerSprites)) {
      if (!players[id]) {
        this.playerSprites[id].destroy();
        delete this.playerSprites[id];
      }
    }

    // Add / update sprites for connected players.
    for (const [id, player] of Object.entries(players)) {
      if (!this.playerSprites[id]) {
        const sprite = this.add.rectangle(player.x, player.y, 32, 32, 0xe94560);
        this.playerSprites[id] = sprite;
      } else {
        this.playerSprites[id].setPosition(player.x, player.y);
      }
    }
  }
}
