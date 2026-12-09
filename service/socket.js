import { WebSocketServer, WebSocket } from 'ws';

let socketServer;

// Attaches a WebSocket server to the same HTTP server Express is already
// listening on, so it shares the port (and, in production, Caddy's
// reverse proxy) instead of needing one of its own.
export function attachSocket(httpServer) {
  socketServer = new WebSocketServer({ server: httpServer, path: '/ws' });

  socketServer.on('connection', (socket) => {
    socket.isAlive = true;
    socket.on('pong', () => {
      socket.isAlive = true;
    });

    // Relay whatever a client sends (chat messages) to every other
    // connected client.
    socket.on('message', (data) => {
      socketServer.clients.forEach((client) => {
        if (client !== socket && client.readyState === WebSocket.OPEN) {
          client.send(data);
        }
      });
    });
  });

  // Drops dead connections (closed laptop lids, lost wifi, etc.) instead of
  // leaking sockets forever.
  setInterval(() => {
    socketServer.clients.forEach((client) => {
      if (client.isAlive === false) return client.terminate();
      client.isAlive = false;
      client.ping();
    });
  }, 10000);
}

// Lets backend routes push a message to every connected client directly,
// not just relay what a client itself sent.
export function broadcast(payload) {
  if (!socketServer) return;
  const data = JSON.stringify(payload);
  socketServer.clients.forEach((client) => {
    if (client.readyState === WebSocket.OPEN) {
      client.send(data);
    }
  });
}
