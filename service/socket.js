import { WebSocketServer, WebSocket } from 'ws';
import crypto from 'node:crypto';
import { findUserIdByToken } from './sessionTokens.js';
import { getSessionById } from './db.js';

let socketServer;

function readCookie(header, name) {
  if (!header) return null;
  const match = header.split(';').map((part) => part.trim()).find((part) => part.startsWith(`${name}=`));
  return match ? decodeURIComponent(match.slice(name.length + 1)) : null;
}

async function isSessionParticipant(session, userId) {
  return Boolean(session && userId && (session.host.id === userId || session.participants.includes(userId)));
}

// Attaches a WebSocket server to the same HTTP server Express is already
// listening on, so it shares the port (and, in production, Caddy's
// reverse proxy) instead of needing one of its own.
export function attachSocket(httpServer) {
  socketServer = new WebSocketServer({ server: httpServer, path: '/ws' });

  socketServer.on('connection', (socket, request) => {
    socket.isAlive = true;
    // Identify who's on the other end of this socket using the same auth
    // cookie the REST API uses, so chat messages can be scoped to the
    // session's actual participants instead of blasted to every client.
    // The listener below is attached synchronously (before this lookup
    // resolves) so a message sent right after the client's `open` event
    // can't race ahead of it and get silently dropped; `userIdReady` is
    // awaited inside the handler instead.
    socket.userIdReady = findUserIdByToken(readCookie(request.headers.cookie, 'token')).then((userId) => {
      socket.userId = userId;
      return userId;
    });

    socket.on('pong', () => {
      socket.isAlive = true;
    });

    socket.on('message', async (data) => {
      let parsed;
      try {
        parsed = JSON.parse(data.toString());
      } catch {
        return;
      }

      if (parsed.type !== 'chat') return;

      const [userId, session] = await Promise.all([socket.userIdReady, getSessionById(parsed.conversationId)]);
      if (!(await isSessionParticipant(session, userId))) return;

      // Assign the permanent id here (not on the client) so every
      // recipient, including the sender, ends up with the same identifier.
      const message = { ...parsed, id: crypto.randomUUID() };
      const payload = JSON.stringify(message);

      for (const client of socketServer.clients) {
        if (client.readyState !== WebSocket.OPEN) continue;
        // Awaiting each recipient's own userIdReady (rather than reading
        // client.userId directly) avoids a race where a client that
        // connected moments ago hasn't resolved its identity yet.
        const clientUserId = await client.userIdReady;
        if (await isSessionParticipant(session, clientUserId)) {
          client.send(payload);
        }
      }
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
