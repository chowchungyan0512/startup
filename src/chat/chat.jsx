import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';
import { isSocketConnected, onSocketMessage, onSocketStatusChange, sendSocketMessage } from '../socket/socketClient';
import './chat.css';

export function Chat() {
  const { user } = useAuth();
  const [mySessions, setMySessions] = useState([]);
  const [activeTab, setActiveTab] = useState(null);
  const [messagesBySession, setMessagesBySession] = useState({});
  const [draft, setDraft] = useState('');
  const [error, setError] = useState('');
  const [connected, setConnected] = useState(() => isSocketConnected());

  useEffect(() => {
    fetch('/api/sessions/mine')
      .then((response) => (response.ok ? response.json() : Promise.reject(new Error('Could not load your sessions.'))))
      .then((sessions) => {
        setMySessions(sessions);
        setActiveTab((current) => current ?? sessions[0]?.id ?? null);
      })
      .catch((err) => setError(err.message));
  }, []);

  // Real WebSocket connection: the backend assigns each message a permanent
  // id and relays it to every participant of that session, including the
  // sender, so there's no separate local echo to keep in sync.
  useEffect(() => {
    return onSocketMessage((data) => {
      if (data.type !== 'chat') return;
      setMessagesBySession((prev) => {
        const existing = prev[data.conversationId] || [];
        if (existing.some((message) => message.id === data.id)) return prev;
        return { ...prev, [data.conversationId]: [...existing, { ...data, you: data.username === user.username }] };
      });
    });
  }, [user.username]);

  useEffect(() => onSocketStatusChange(setConnected), []);

  function handleSend(event) {
    event.preventDefault();
    const text = draft.trim();
    if (!text || !activeTab || !connected) return;

    sendSocketMessage({
      type: 'chat',
      conversationId: activeTab,
      author: user.name,
      username: user.username,
      text,
    });
    setDraft('');
  }

  const activeSession = mySessions.find((session) => session.id === activeTab);
  const activeMessages = (activeTab && messagesBySession[activeTab]) || [];

  return (
    <main>
      <section aria-labelledby="chat-title">
        <p className="eyebrow">Study together, wherever you are</p>
        <h1 id="chat-title">Group chat.</h1>
        <p className="muted">Coordinate your next session and keep the conversation in one place.</p>
      </section>

      {error && <p className="data-note">{error}</p>}

      {mySessions.length === 0 && !error && (
        <p className="muted">
          You haven't joined any sessions yet. <Link to="/find-partners">Find a study partner</Link> to start chatting.
        </p>
      )}

      {mySessions.length > 0 && (
        <section className="chat-layout" aria-label="Study group conversations">
          <div className="chat-tabs" role="tablist" aria-label="Joined study sessions">
            {mySessions.map((session) => (
              <button
                key={session.id}
                className={`chat-tab${session.id === activeTab ? ' is-active' : ''}`}
                type="button"
                role="tab"
                aria-selected={session.id === activeTab}
                onClick={() => setActiveTab(session.id)}
              >
                <strong>{session.course}</strong>
                <span>{session.participants.length + 1} members</span>
              </button>
            ))}
          </div>

          <div className="chat-window">
            <header className="chat-window-header">
              <h2>{activeSession?.course}</h2>
              <p>{activeSession && `${activeSession.date} · ${activeSession.time} · ${activeSession.location}`}</p>
            </header>
            <div className="chat-messages">
              {activeMessages.map((message) => (
                <div className={`chat-message${message.you ? ' chat-message-you' : ''}`} key={message.id}>
                  <span className="chat-author">
                    {message.you ? 'You' : <Link to={`/classmates/${message.username}`}>{message.author}</Link>}
                  </span>
                  <p>{message.text}</p>
                </div>
              ))}
              {activeMessages.length === 0 && <p className="muted">No messages yet. Say hello!</p>}
            </div>
            {!connected && <p className="data-note" role="status">Disconnected - trying to reconnect...</p>}
            <form className="chat-composer" onSubmit={handleSend}>
              <label className="visually-hidden" htmlFor="message-input">Message your study group</label>
              <input
                className="form-control"
                id="message-input"
                type="text"
                placeholder="Write a message..."
                autoComplete="off"
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                disabled={!connected}
              />
              <button className="button button-primary" type="submit" disabled={!draft.trim() || !connected}>Send</button>
            </form>
            <p className="websocket-note"><strong>Live over WebSocket:</strong> Messages are sent and received over a real /ws connection to the CampusConnect backend.</p>
          </div>
        </section>
      )}
    </main>
  );
}
