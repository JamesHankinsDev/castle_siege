const BTN = { width: 72, height: 72, borderRadius: 8, background: '#2d2d4e', border: '2px solid #4a4a7a', color: '#fff', fontSize: 28, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', userSelect: 'none', WebkitTapHighlightColor: 'transparent' };

export default function DPad({ onDirection }) {
  const press = (dir) => (e) => { e.preventDefault(); onDirection(dir); };

  return (
    <div style={{ display: 'grid', gridTemplate: 'repeat(3, 72px) / repeat(3, 72px)', gap: 8 }}>
      <div />
      <button style={BTN} onPointerDown={press('up')}>▲</button>
      <div />
      <button style={BTN} onPointerDown={press('left')}>◀</button>
      <div style={{ ...BTN, background: '#1a1a2e', border: '2px solid #2d2d4e' }} />
      <button style={BTN} onPointerDown={press('right')}>▶</button>
      <div />
      <button style={BTN} onPointerDown={press('down')}>▼</button>
      <div />
    </div>
  );
}
