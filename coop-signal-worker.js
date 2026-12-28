/* SharedWorker relay for same-origin co-op signaling (tabs / Playwright). */
const rooms = new Map(); // roomCode -> Set<MessagePort>

function roomSet(code) {
  let set = rooms.get(code);
  if (!set) {
    set = new Set();
    rooms.set(code, set);
  }
  return set;
}

self.onconnect = (event) => {
  const port = event.ports[0];
  let code = null;
  port.onmessage = (ev) => {
    const msg = ev.data;
    if (!msg) return;
    if (msg.type === 'join') {
      code = msg.code;
      roomSet(code).add(port);
      port.postMessage({ type: 'joined', code });
      return;
    }
    if (msg.type === 'leave') {
      if (code) roomSet(code).delete(port);
      code = null;
      return;
    }
    if (!code) return;
    const peers = roomSet(code);
    for (const p of peers) {
      if (p !== port) {
        try { p.postMessage(msg); } catch { /* */ }
      }
    }
  };
  port.start();
};
