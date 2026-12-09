# CS 260 Notes

I love web programming

This file represents what I have learned about web programming.

- [My startup](https://startup.campusconnect.click)
- [My simon](https://simon.campusconnect.click)

## Helpful links

- [Course instruction](https://github.com/webprogramming260)
- [Canvas](https://byu.instructure.com)
- [MDN](https://developer.mozilla.org)

## AWS

Rented an EC2 instance and leased campusconnect.click. Caddy on the server reverse-proxies subdomains to different local ports/services (startup.campusconnect.click, simon.campusconnect.click), so each deliverable/app gets its own subdomain without a separate server.

## HTML

Learned to structure pages with proper semantic elements (header, nav, main, section, article, footer) and to keep heading levels properly nested (h1 > h2 > h3) instead of skipping levels for style reasons. Also learned forms that submit real data should use method="post" instead of "get" so values aren't appended to the URL.

## CSS

Reviewed and deployed the course's Simon CSS example to simon.campusconnect.click. Compared it against my own CampusConnect styling — both use Bootstrap as a base framework layered with custom CSS (colors, fonts, spacing) rather than relying on Bootstrap defaults alone. Reinforced the value of CSS custom properties (`:root` variables) for keeping a consistent color system across many pages instead of repeating hex values.

## React

Ported the Simon CSS example over to React with Vite and React Router, then deployed it to simon.campusconnect.click, replacing the static CSS version. Key things that clicked:

- A Vite React app is a single `index.html` with one `<div id="root">` — React Router swaps what renders inside it based on the URL, instead of the browser loading a different `.html` file per page like my static CampusConnect pages do.
- Each view (login, play, scores, about) became its own component in its own folder, with its own scoped CSS file imported directly into the component (`import './play.css'`) instead of one shared stylesheet — this made it obvious which styles belong to which view.
- `class` becomes `className` in JSX since `class` is a reserved JavaScript keyword.
- Static assets referenced by URL (like `placeholder.jpg`) need to live in `public/` and be referenced from the site root (`/placeholder.jpg`), since Vite doesn't process that folder's contents at all.
- The production deploy is different from a static site: you have to `npm run build` first (which bundles everything into a `dist/` folder) and deploy *that*, not the raw source files.

## React Part 2: Reactivity

Reviewed and deployed the course's Simon React example (with reactivity already built in) to simon.campusconnect.click, replacing the Simon routing-only version. Then made my own startup fully interactive:

- Since there's no backend yet, I wrote one small module (`src/mock/store.js`) that wraps `localStorage` behind functions shaped like a future API (`loginUser`, `addSession`, `joinSession`, `updateCurrentUser`, ...). Every component calls these functions instead of touching `localStorage` directly, so swapping in real `fetch` calls for the Service deliverable should mean changing this one file plus call sites, not the component logic.
- `useState` lives in the component that owns that piece of UI state — auth state in a context so `Header`/`Home`/`Profile` can all read who's logged in, search/filter state local to `FindPartners`, chat messages and the active tab local to `Chat`.
- `useEffect` + `setInterval` is a good stand-in for "data the server will eventually push": I used it for a simulated notification feed on the dashboard and a simulated incoming chat message, both returning a cleanup function that calls `clearInterval` so the interval doesn't keep running after the component unmounts.
- Learned the hard way that `await someSyncFunction()` inside a `try/catch` still works for catching thrown errors — so a mock function doesn't need to be artificially wrapped in a Promise just to match the shape of code that will later call a real async API.

## Service

Reviewed and deployed the course's Simon Service example to simon.campusconnect.click (replacing the Simon React routing/reactivity-only version), then converted my own startup into a real Node/Express backend. Things I learned:

- The deploy script matters as much as the code: `deployService.sh` copies the Vite build into a `public/` folder *next to* `service/index.js` on the server, not into a sibling `dist/` folder the way my old `deployReact.sh` did. My `index.js` was still looking for `../dist` from the old layout, so the API worked perfectly in production but the homepage itself 404'd until I changed it to serve `__dirname/public`. A good reminder to actually load the deployed site, not just curl the API, after deploying.
- The course's own deployService.sh copies `service/*.js` and `service/*.json` with flat globs, which silently drops subdirectories. My service has `middleware/` and `routes/` folders (Simon's doesn't), so I had to change the copy step to walk every item in `service/` instead, skipping only `node_modules`.
- Moved from the React Part 2 deliverable's localStorage mock back to real `fetch` calls now that a backend exists. Since I'd written the mock functions to mirror what a real API call would look like, most of the swap was just replacing `store.xyz(...)` with the matching `fetch('/api/xyz', ...)` - the component logic (state, effects, error handling) barely changed.
- `FindPartners`'s filter buckets (location/date/availability/size) used to be precomputed and stored directly on each mock session. The real backend just stores the plain fields a user typed (location text, a date, a time, a number), so I moved that "guess a filter key from plain text" logic into a small frontend util instead of teaching the backend about it - keeps the service simple and avoids filtering logic living in two places that could drift apart.

## DB

Set up a free MongoDB Atlas cluster and switched `service/db.js` from in-memory arrays to real collection calls. Things I learned:

- Atlas never shows you a database user's password again after you set it — only "Edit Password" to generate a new one. If you forget it, there's no "forgot password" recovery, you just reset it.
- The `mongodb` driver's `insertOne(doc)` mutates `doc` in place by adding `_id` to it. I didn't realize this at first and ended up with a stray `_id` field leaking into my API responses alongside the `id` field I was already building — fixed by inserting a spread copy (`insertOne({ ...doc })`) and keeping the original clean for the response.
- `dbConfig.json` holds the real hostname/username/password and goes in `.gitignore` immediately, before even writing the connection code — easy to forget the order and risk committing it once, which is enough.
- Verified it was actually working (not just "no errors") by restarting the whole service and confirming a previously created session's joined participant was still there — in-memory data would have reset to empty on restart, so this is proof it's really in Atlas.
- A session document stores its host as a plain embedded object (id/username/name/etc, via the same `toPublicUser` helper used elsewhere) rather than the full user record, so a bcrypt hash never ends up duplicated into every session a user creates.
- Also moved login session tokens out of an in-memory Map and into their own `authTokens` collection, after feedback pointed out that in-memory tokens meant every logged-in user got signed out on every restart. Reused the same pattern as everything else (a tiny module wrapping collection calls) rather than mixing token lookups into `db.js`.
- Reviewed and deployed the course's Simon DB example to simon.campusconnect.click (replacing the Simon Service version), reusing the same Atlas cluster but a different database name (`simon` vs. my own `campusconnect`) so the two projects' data never collide even though they share one cluster.

## WebSocket

Reviewed and deployed the course's Simon WebSocket example to simon.campusconnect.click, then replaced the last remaining mock in my own app (`Chat`'s localStorage-backed `setInterval` feed) with a real WebSocket connection. Things I learned:

- A `WebSocketServer` can attach to the exact same `http.Server` instance Express is already listening on (`new WebSocketServer({ server: httpServer, path: '/ws' })`) instead of opening a second port — this is why Caddy needed zero extra configuration to proxy it: it's the same TCP connection Express's HTTP traffic already goes through, just upgraded.
- `vite.config.js`'s dev proxy needs its own entry for `/ws` with `ws: true`, separate from the `/api` entry, or the dev server won't know to upgrade that path to a WebSocket connection instead of treating it as a normal HTTP request.
- The backend's relay only forwards a message to *other* connected clients (`client !== socket`), not back to the sender — so the sender has to add their own message to the UI immediately when they hit send, rather than waiting for it to come back over the socket. I missed this at first and messages I sent myself just never appeared.
- A WebSocket connection is a nice fit for more than chat: I also used `broadcast()` from inside the `sessions.js` route handlers themselves (not from a client message) to push a live notification to everyone connected whenever someone creates or joins a study session — proving the backend can push data on its own initiative, not just relay what a client already sent.
- Verified the whole thing against the real production domain, not just localhost: connected two separate `ws` clients directly to `wss://startup.campusconnect.click/ws`, confirmed a chat message sent from one arrived at the other, then registered a user and created a session over real HTTPS and confirmed a notification event arrived on the open socket in real time.
- Deleting `src/mock/store.js` once `Chat` no longer needed it removed the last trace of simulated/placeholder data from the app — everything a user sees now comes from either a real MongoDB-backed REST endpoint or a real WebSocket push.
