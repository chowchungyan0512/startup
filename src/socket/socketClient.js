const handlers = new Set();
const statusHandlers = new Set();

let socket;
let reconnectDelay = 1000;
const MAX_RECONNECT_DELAY = 10000;

function connect() {
  const protocol = window.location.protocol === 'http:' ? 'ws' : 'wss';
  socket = new WebSocket(`${protocol}://${window.location.hostname}:${window.location.port}/ws`);

  socket.onopen = () => {
    reconnectDelay = 1000;
    statusHandlers.forEach((handler) => handler(true));
  };

  socket.onmessage = (event) => {
    try {
      const data = JSON.parse(event.data);
      handlers.forEach((handler) => handler(data));
    } catch {
      // Ignore anything that isn't valid JSON.
    }
  };

  socket.onclose = () => {
    statusHandlers.forEach((handler) => handler(false));
    // Retry with backoff instead of leaving the user disconnected until
    // they manually reload the page.
    setTimeout(connect, reconnectDelay);
    reconnectDelay = Math.min(reconnectDelay * 2, MAX_RECONNECT_DELAY);
  };
}

connect();

export function sendSocketMessage(payload) {
  if (socket.readyState === WebSocket.OPEN) {
    socket.send(JSON.stringify(payload));
  }
}

export function onSocketMessage(handler) {
  handlers.add(handler);
  return () => handlers.delete(handler);
}

export function isSocketConnected() {
  return socket.readyState === WebSocket.OPEN;
}

export function onSocketStatusChange(handler) {
  statusHandlers.add(handler);
  return () => statusHandlers.delete(handler);
}
