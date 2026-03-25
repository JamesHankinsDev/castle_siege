import { useEffect, useRef, useState } from 'react';
import { io } from 'socket.io-client';
import DPad from './components/DPad.jsx';

const SOCKET_URL = import.meta.env.VITE_SOCKET_URL ?? 'http://localhost:3001';

export default function App() {
  const socketRef = useRef(null);
  const [connected, setConnected] = useState(false);

  useEffect(() => {
    const socket = io(SOCKET_URL);
    socketRef.current = socket;

    socket.on('connect', () => setConnected(true));
    socket.on('disconnect', () => setConnected(false));

    return () => socket.disconnect();
  }, []);

  const sendInput = (direction) => {
    if (!socketRef.current) return;
    const delta = { up: [0, -8], down: [0, 8], left: [-8, 0], right: [8, 0] }[direction] ?? [0, 0];
    socketRef.current.emit('player:input', { x: delta[0], y: delta[1] });
  };

  return (
    <div style={styles.root}>
      <div style={styles.status}>
        <span style={{ color: connected ? '#4ade80' : '#f87171' }}>
          {connected ? 'Connected' : 'Connecting…'}
        </span>
      </div>
      <DPad onDirection={sendInput} />
    </div>
  );
}

const styles = {
  root: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: '100dvh',
    padding: '2rem 1rem',
  },
  status: {
    fontSize: '1rem',
    fontWeight: 'bold',
    letterSpacing: '0.05em',
    textTransform: 'uppercase',
  },
};
