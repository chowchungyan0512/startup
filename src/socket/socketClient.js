const protocol = window.location.protocol === 'http:' ? 'ws' : 'wss';
const socket = new WebSocket(`${protocol}://${window.location.hostname}:${window.location.port}/ws`);

const handlers = new Set();

socket.onmessage = (event) => {
  try {
    const data = JSON.parse(event.data);
    handlers.forEach((handler) => handler(data));
  } catch {
    // Ignore anything that isn't valid JSON.
  }
};

export function sendSocketMessage(payload) {
  if (socket.readyState === WebSocket.OPEN) {
    socket.send(JSON.stringify(payload));
  }
}

export function onSocketMessage(handler) {
  handlers.add(handler);
  return () => handlers.delete(handler);
}
