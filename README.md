# CampusConnect

[My Notes](notes.md)

CampusConnect is an online app meant to aid college students in finding study partners and arranging study sessions. Students can build their profiles, join study groups according to the subjects they have, arrange study sessions, and engage in chatting with other participants.

> [!NOTE]
> This is a template for your startup application. You must modify this `README.md` file for each phase of your development. You only need to fill in the section for each deliverable when that deliverable is submitted in Canvas. Without completing the section for a deliverable, the TA will not know what to look for when grading your submission. Feel free to add additional information to each deliverable description, but make sure you at least have the list of rubric items and a description of what you did for each item.

> [!NOTE]
> If you are not familiar with Markdown then you should review the [documentation](https://docs.github.com/en/get-started/writing-on-github/getting-started-with-writing-and-formatting-on-github/basic-writing-and-formatting-syntax) before continuing.

### Elevator pitch

CampusConnect is a web app that lets college students connect with study partners and arrange study groups. Students are able to create their own profiles, connect with other students who are taking the same classes, create or join study groups, and communicate using real-time chat. CampusConnect combines study groups and communication into one app.

### Design

![Design image](public/CampusConnect.jpg)

<!-- ```mermaid
sequenceDiagram
    actor You
    actor Website
    You->>Website: Replace this with your design
``` -->

### Key features

- User Account — Users can create an account and log into the system.
- User Profile — The user has the ability to add personal information like major and class.
- Study Session — Students can create study sessions with course, date, time, location, and number of participants.
- Find Study Partner — Students can look up study sessions along with other students taking similar classes.
- Join Study Session — User can join open study groups.
- Chat — Real-time chat allows members of the study group to communicate.
- Study Location — The Google Maps API will be used in the app for details about study location.
- Real-Time Notification — Users can get notifications whenever a new member joins the study session or sends a message.

### Technologies

I am going to use the required technologies in the following ways.

- **HTML** - HTML will be the base for the app's structure. Components written using React will utilize HTML elements to structure various pages such as the login page, dashboard, study session page, and user profile.
- **CSS** - CSS will be used in designing CampusConnect and ensuring that the app is easy to use. This will include layout, color, button, card, navigation, form, responsive design, and animations.
- **React** - React will be used to develop the user interface of CampusConnect. There will be many components such as navigation bars, study session cards, forms, profiles, and chat messages that can be used and reused within the app. React Router will be used for navigating pages without a need to refresh the page. React state will enable reactions to events like participating in a study session or receiving a new message.
- **Service** - The web app backend will offer services like authentication and other app functionalities. Examples of the functions that the backend will provide include user registration, user login, creation of study sessions, fetching study sessions, session joining, and more. The backend will also call the Google Maps API to validate and display study locations, and the Google Calendar API to sync a student's availability and joined sessions with their personal calendar.
- **DB/Login** - The database will hold authentication data and app data. The user accounts, user profiles, study sessions, membership to study sessions, and chats will be held in the database.
- **WebSocket** - WebSocket will facilitate real-time communication between the frontend and backend. It will mainly be used for the study-session chat. WebSocket can also be used to notify the user if anyone joins their study session.

## 🚀 Specification Deliverable

> [!NOTE]
> Fill in this sections as the submission artifact for this deliverable. You can refer to this [example](https://github.com/webprogramming260/startup-example/blob/main/README.md) for inspiration.

For this deliverable I did the following. I checked the box `[x]` and added a description for things I completed.

- [x] I completed the prerequisites for this deliverable (Git commit requirement)
- [x] Proper use of Markdown
- [x] A concise and compelling elevator pitch
- [x] Description of key features
- [x] Description of how you will use each technology including your 3rd party API and use of WebSocket
- [x] One or more rough sketches of your application. Images must be embedded in this file using Markdown image references.

## 🚀 AWS deliverable

For this deliverable I did the following. I checked the box `[x]` and added a description for things I completed.

- [x] **Rented EC2 server**
- [x] **Leased domain name** - campusconnect.click
- [x] **Server accessible** from my domain: [https://campusconnect.click](https://campusconnect.click)

## 🚀 HTML deliverable

For this deliverable I did the following. I checked the box `[x]` and added a description for things I completed.

- [x] I completed the prerequisites for this deliverable (Simon deployed, GitHub link, Git commits)
- [x] **HTML pages** - Added `login.html`, `index.html`, `find-partners.html`, `study-session.html`, `profile.html`, and `chat.html`.
- [x] **Proper HTML element usage** - Used semantic `header`, `nav`, `main`, `section`, `article`, `form`, and `footer` elements.
- [x] **Links** - Added navigation links between login, the main dashboard, study-partner discovery, study-session creation, the user profile, and group chat.
- [x] **Text** - Added CampusConnect content for authentication, session discovery, session creation, study-partner matching, host information, and group conversation.
- [x] **3rd party API placeholder** - Added a campus map API placeholder on `study-session.html` for validating study locations, and a calendar-sync API placeholder on `profile.html` for syncing availability and joined sessions.
- [x] **Images** - Added a placeholder profile image used as the avatar across the navigation, profile, chat, and classmate-profile pages.
- [x] **Login placeholder** - Added a login form and Alex Morgan user display with avatar in the navigation dropdown, which opens the editable profile page.
- [x] **DB data placeholder** - Added sample open study sessions and joined sessions on `index.html`, session/host search results on `find-partners.html`, and saved profile fields on `profile.html`, all labeled as database records.
- [x] **WebSocket placeholder** - Added `chat.html` with joined-session conversations and a clearly labeled placeholder for the future WebSocket connection, plus a "Recent notifications" section on `index.html` labeled as a real-time placeholder for live updates.

## 🚀 CSS deliverable

For this deliverable I did the following. I checked the box `[x]` and added a description for things I completed.

- [x] I completed the prerequisites for this deliverable (Simon deployed to [simon.campusconnect.click](https://simon.campusconnect.click), source at [github.com/chowchungyan0512/simon-css](https://github.com/chowchungyan0512/simon-css) with a footer link back to this startup repository, Git commits)
- [x] **Visually appealing colors and layout. No overflowing elements.** - Added a responsive CampusConnect layout with a teal, coral, cream, and yellow visual system.
- [x] **Use of a CSS framework** - Added Bootstrap 5.3 through its CDN and used its form, button, and utility classes alongside the custom design.
- [x] **All visual elements styled using CSS** - Styled navigation, cards, forms, buttons, session records, status badges, and responsive states in `styles.css`.
- [x] **Responsive to window resizing using flexbox and/or grid display** - Used CSS Grid, Flexbox, and a mobile breakpoint across the pages.
- [x] **Use of an imported font** - Imported DM Sans and Space Grotesk from Google Fonts.
- [x] **Use of different types of selectors including element, class, ID, and pseudo selectors** - Used element, class, ID, attribute, descendant, and pseudo-class selectors.

## 🚀 React part 1: Routing deliverable

For this deliverable I did the following. I checked the box `[x]` and added a description for things I completed.

- [x] I completed the prerequisites for this deliverable (Simon ported to React and deployed to [simon.campusconnect.click](https://simon.campusconnect.click), with a footer link back to this startup repository, Git commits)
- [x] **Bundled using Vite** - Replaced the static HTML pages with a Vite project (`package.json`, `vite.config.js`). `index.html` is now the Vite/React entry point that loads `src/main.jsx`, and `npm run build` produces the production bundle in `dist/`.
- [x] **Components** - Converted every page into its own React component: `Home`, `Login`, `FindPartners`, `StudySession`, `Chat`, `Profile`, and `OtherProfile` (the classmate view), plus shared `Header` and `Footer` components used across all pages. No reactivity was added yet, as that is scoped to the next deliverable.
- [x] **Router** - Added `react-router-dom` with a `BrowserRouter`/`Routes` setup in `app.jsx`. The header navigation uses `NavLink` so the active page is highlighted the same way the static `aria-current` styling worked before, and a catch-all route renders a 404 page.

## 🚀 React part 2: Reactivity deliverable

For this deliverable I did the following. I checked the box `[x]` and added a description for things I completed.

- [x] I completed the prerequisites for this deliverable (Simon React Part 2 deployed to [simon.campusconnect.click](https://simon.campusconnect.click), with a footer link back to this startup repository, Git commits)
- [x] **All functionality implemented or mocked out** - Added `src/mock/store.js`, a localStorage-backed stand-in for the future backend: registration/login/logout, creating and joining study sessions, updating a profile, and a simulated notification feed, all mirroring the shape a real `fetch`-based service will have. Registering, creating/joining sessions, searching on Find Partners, sending chat messages, switching chat tabs, and saving a profile are all fully interactive now, with data persisting in localStorage across reloads.
- [x] **Hooks** - `useState` drives every interactive view (auth state in `AuthContext`, session lists and join/search filters on `Home`/`FindPartners`, chat messages and the active tab in `Chat`, form fields in `Profile`). `useEffect` runs the simulated live-notification feed on `Home` and the simulated incoming chat message on `Chat`, both using `setInterval` with a cleanup function to mock what a later WebSocket connection will push.

## 🚀 Service deliverable

For this deliverable I did the following. I checked the box `[x]` and added a description for things I completed.

- [x] I completed the prerequisites for this deliverable (Simon Service deployed to [simon.campusconnect.click](https://simon.campusconnect.click), with a footer link back to this startup repository, Git commits)
- [x] **Node.js/Express HTTP service** - `service/index.js`, an Express app with JSON body parsing and cookie parsing middleware, running on port 4000.
- [x] **Static middleware for frontend** - `express.static` with a catch-all route serves the built React app (`service/public`, placed there by `deployService.sh`) from the same service in production.
- [x] **Calls to third party endpoints** - The frontend's "Need a study break?" card on the dashboard calls our backend's `GET /api/study-break` (`service/routes/misc.js`), which calls the public icanhazdadjoke.com API server-side and returns the result.
- [x] **Backend service endpoints** - `service/routes/auth.js`, `sessions.js`, and `profile.js` provide registration/login/logout, study-session search/create/join, and profile read/update plus a public classmate lookup, all backed by MongoDB.
- [x] **Frontend calls service endpoints** - `AuthContext`, `Home`, `FindPartners`, `StudySession`, and `Profile` all call real `/api/...` endpoints with `fetch` now (switched back from the Reactivity deliverable's localStorage mock). Only `Chat` still uses the local mock, since there's no chat endpoint yet - that's the WebSocket deliverable.
- [x] **Supports registration, login, logout, and restricted endpoint** - `middleware/auth.js`'s `requireAuth` protects endpoints like `GET /api/auth/me`, `PUT /api/profile`, and session create/join behind a valid session cookie.
- [x] **Uses BCrypt to hash passwords** - `bcryptjs` hashes passwords on register and verifies them on login in `service/routes/auth.js`.

## 🚀 DB deliverable

For this deliverable I did the following. I checked the box `[x]` and added a description for things I completed.

- [x] I completed the prerequisites for this deliverable (Simon DB deployed to [simon.campusconnect.click](https://simon.campusconnect.click) with its own `dbConfig.json` credentials, footer link back to this startup repository, Git commits)
- [x] **Stores data in MongoDB** - Set up a free MongoDB Atlas cluster and added `service/database.js` (connects via `MongoClient`, pings on startup) plus a `service/dbConfig.json` (gitignored, never committed) holding the connection credentials. `service/db.js` reads/writes `users` and `sessions` collections instead of in-memory arrays, using `insertOne`, `find`, `findOne`, `updateOne`, and `$addToSet` for joining a session.
- [x] **Stores credentials in MongoDB** - Registered users' bcrypt password hashes are stored in the `users` collection in Atlas, not in memory, and login session tokens are stored in an `authTokens` collection (`service/sessionTokens.js`) rather than an in-memory Map. Verified end-to-end: registered a user, created a session, killed the service process entirely, started a brand new one, and confirmed both the session data and the original login cookie still worked against the new process - proof it survives a real restart, not just a reload.

## 🚀 WebSocket deliverable

For this deliverable I did the following. I checked the box `[x]` and added a description for things I completed.

- [x] I completed the prerequisites for this deliverable (Simon WebSocket deployed to [simon.campusconnect.click](https://simon.campusconnect.click) with its own `dbConfig.json` credentials, footer link back to this startup repository, Git commits)
- [x] **Backend listens for WebSocket connection** - Added `service/socket.js`, which attaches a `WebSocketServer` (from the `ws` package) to the same HTTP server Express listens on (`path: '/ws'`), so it shares the port and, in production, Caddy's reverse proxy with no extra config. It relays any message a client sends to every other connected client, exposes a `broadcast()` helper the REST routes can call directly, and runs a ping/pong keepalive that terminates dead connections every 10 seconds.
- [x] **Frontend makes WebSocket connection** - Added `src/socket/socketClient.js`, a small singleton that opens `wss://<host>/ws` (or `ws://` in dev) once on load and exposes `sendSocketMessage`/`onSocketMessage` for any component to use. `vite.config.js` proxies `/ws` to the local backend during development the same way `/api` already is.
- [x] **Data sent over WebSocket connection** - `src/chat/chat.jsx` sends a `{type: 'chat', conversationId, author, text}` message over the socket whenever the user submits the chat form. `service/routes/sessions.js` also calls `broadcast()` directly from the backend whenever someone creates or joins a study session, pushing a `{type: 'notification', message}` event to every connected client.
- [x] **WebSocket data displayed** - `Chat` listens for incoming `chat` messages and appends them live to the matching study session's conversation thread. The backend assigns each message a permanent id and relays it to every participant of that session, *including the sender*, so there's a single source of truth for a message's identity instead of the client guessing its own id. `Home` listens for `notification` messages and renders them in the "Recent notifications" section as they arrive, with no polling or page refresh needed.
- [x] **Application is fully functional** - Removed the last mock in the app: `src/mock/store.js` (the `setInterval`-simulated chat feed and localStorage-backed `Chat` component) is deleted entirely, and `Chat` now lists the user's real joined/hosted study sessions (from `/api/sessions/mine`) as conversation tabs and sends/receives real messages over `/ws`. The placeholder `GET /api/notifications` endpoint was removed in favor of the live WebSocket push described above. Verified end-to-end against production: connected two separate WebSocket clients directly to `wss://startup.campusconnect.click/ws`, sent a chat message from one and confirmed the other received it, then registered a user and created a session over real HTTPS and confirmed a `notification` event arrived over the open socket in real time.
- [x] **Addressed TA feedback on the WebSocket deliverable**:
  - *Reconnection logic* - `src/socket/socketClient.js` now re-opens the connection on `onclose` with exponential backoff (1s, 2s, 4s... capped at 10s), resetting the delay once a connection succeeds, instead of leaving the user disconnected until they reload.
  - *Secure the message relay* - `service/socket.js` now identifies the user on each socket from their existing auth cookie (the same one the REST API uses) at connection time, and a chat message is only relayed to clients who are the host or a participant of that `conversationId`'s session - verified with a script that registers a host, a joined participant, and an outsider, and confirms only the first two receive a message sent to that session.
  - *Centralize message id generation* - The backend assigns each chat message's `id` (via `crypto.randomUUID()`) when it relays the message, rather than the client generating one with `Math.random()`, and sends it back to the sender the same way it does to everyone else, so every client agrees on one identifier per message.
  - *Handle connection state in the UI* - `socketClient.js` exposes `isSocketConnected()`/`onSocketStatusChange()`, and `Chat` uses them to show a "Disconnected - trying to reconnect..." banner and disable the message input/send button while the socket is down.
