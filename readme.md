&lt;div align=&quot;center&quot;&gt;

  &lt;!-- Place your downloaded banner image at ./docs/banner.png (or update the path below) --&gt;
  &lt;img src=&quot;./docs/banner.png&quot; alt=&quot;Collab-On-Canvas — Draw together. Learn faster.&quot; width=&quot;100%&quot; /&gt;

  &lt;br /&gt;
  &lt;br /&gt;

  &lt;h3&gt;Draw together. Learn faster.&lt;/h3&gt;

  &lt;p&gt;
    A real-time multiplayer collaborative whiteboard built with React, HTML5 Canvas, and Socket.IO—complete with live cursors, server-synced undo/redo, local Magic Shape auto-snap, and a Gemini Vision AI drawing coach.
  &lt;/p&gt;

  &lt;p&gt;
    &lt;img src=&quot;https://img.shields.io/badge/React-19-20232A?style=flat-square&amp;logo=react&amp;logoColor=61DAFB&quot; alt=&quot;React 19&quot; /&gt;
    &lt;img src=&quot;https://img.shields.io/badge/Vite-8-20232A?style=flat-square&amp;logo=vite&amp;logoColor=646CFF&quot; alt=&quot;Vite 8&quot; /&gt;
    &lt;img src=&quot;https://img.shields.io/badge/Tailwind_CSS-4-20232A?style=flat-square&amp;logo=tailwindcss&amp;logoColor=38BDF8&quot; alt=&quot;Tailwind CSS 4&quot; /&gt;
    &lt;img src=&quot;https://img.shields.io/badge/Node.js-22-20232A?style=flat-square&amp;logo=nodedotjs&amp;logoColor=5FA04E&quot; alt=&quot;Node.js 22&quot; /&gt;
    &lt;img src=&quot;https://img.shields.io/badge/Express-4-20232A?style=flat-square&amp;logo=express&amp;logoColor=FFFFFF&quot; alt=&quot;Express 4&quot; /&gt;
    &lt;img src=&quot;https://img.shields.io/badge/Socket.IO-4.7-20232A?style=flat-square&amp;logo=socketdotio&amp;logoColor=FFFFFF&quot; alt=&quot;Socket.IO&quot; /&gt;
    &lt;img src=&quot;https://img.shields.io/badge/Gemini_Vision-3.5_Flash_Lite-20232A?style=flat-square&amp;logo=googlegemini&amp;logoColor=8E75B2&quot; alt=&quot;Gemini Vision&quot; /&gt;
  &lt;/p&gt;

  &lt;p&gt;
    &lt;a href=&quot;#what-you-can-do&quot;&gt;Features&lt;/a&gt; ·
    &lt;a href=&quot;#getting-started&quot;&gt;Getting Started&lt;/a&gt; ·
    &lt;a href=&quot;#environment-variables&quot;&gt;Environment Variables&lt;/a&gt; ·
    &lt;a href=&quot;#project-structure&quot;&gt;Project Structure&lt;/a&gt; ·
    &lt;a href=&quot;#deployment&quot;&gt;Deployment&lt;/a&gt;
  &lt;/p&gt;

&lt;/div&gt;

---

## About Collab-On-Canvas

**Collab-On-Canvas** started as a simple HTML5 drawing board and evolved into a decoupled, production-deployed studio built to showcase real-time WebSocket engineering and practical AI integrations.

Instead of dropping users onto a bare canvas, it opens with a playful landing page, handles free-tier cold starts with a live `/health` wake-up loader, syncs rooms directly in the URL (`/room/:roomId`), and pairs multiplayer collaboration with an AI coach that guides learners step by step and grades finished sketches.

> Live site: **[collab-whiteboard-nu.vercel.app](https://www.google.com/search?q=https%3A%2F%2Fcollab-whiteboard-nu.vercel.app)** · Backend API: **[collab-whiteboard-1-bzng.onrender.com](https://collab-whiteboard-1-bzng.onrender.com)**

## What you can do

| Feature | What it includes | Availability |
| :--- | :--- | :--- |
| **Free Draw Studio** | Responsive HTML5 canvas with vibrant colors, adjustable brush sizes, eraser, and clean white-background PNG export | Available |
| **URL-Synced Rooms** | Instant shareable `/room/:roomId` links that auto-join and re-join on reconnect with full drawing history | Available |
| **Live Cursors & Presence** | Throttled `cursor-move` broadcasts (~22Hz) with colored name badges, active user count, and *"X is drawing…"* indicators | Available |
| **Latency Ping Badge** | Real WebSocket round-trip latency readout (`ms`) measured every 5 seconds via `ping-check` | Available |
| **Synced Undo / Redo / Clear** | Per-stroke IDs stored on the server so Undo (`Ctrl/Cmd+Z`), Redo (`Ctrl/Cmd+Y`), and Clear stay identical for every collaborator | Available |
| **Magic Shape Auto-Snap** | Zero-API local geometry recognizer that snaps rough freehand strokes into crisp lines, circles, ellipses, squares, rectangles, and triangles—synced across the room | Available |
| **AI Drawing Guide** | Gemini-powered 4–5 step drawing coach with difficulty modes (`easy` / `medium` / `hard`), color tips, and a checkable progress list | Available |
| **AI Art Grading** | Captures the canvas as PNG and sends it to Gemini Vision for a score (`/100`), grade badge, strengths, 2 improvement tips, and room-wide score toast | Available |
| **Wake-Up Loading Screen** | Pings `/health` on load with playful progress animation and a *Continue in Solo Mode* escape hatch during Render cold starts | Available |

## WebSocket Events

| Event | Direction | Purpose |
| :--- | :--- | :--- |
| `join-room` | Client → Server | Joins a room, assigns cursor color, returns full stroke history and presence |
| `cursor-move` | Bidirectional | Throttled live cursor position and drawing state |
| `draw-start` / `drawing` / `stroke-end` | Bidirectional | Streams strokes in real time while recording them in per-room history |
| `replace-last-stroke` | Client → Server | Replaces a rough stroke with its snapped Magic Shape geometry for all peers |
| `undo-stroke` / `redo-stroke` / `clear-canvas` | Client → Server | Mutates room history and broadcasts updated state to everyone in the room |
| `ping-check` | Client ↔ Server | Acknowledgement callback used to calculate live round-trip latency |
| `ai-grade-shared` | Server → Room | Broadcasts a celebratory toast when a collaborator finishes an AI-graded sketch |

## Getting Started

Clone the repository and run the backend and frontend in separate terminals:

```bash
git clone https://github.com/Kallol-JU/Collab-whiteboard.git
cd Collab-whiteboard
```

**1. Start the backend**
```bash
cd backend
npm install
cp .env.example .env
# Add your GEMINI_API_KEY in backend/.env for AI Coach features
npm start
```

**2. Start the frontend**
```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

The frontend runs at `http://localhost:5173` and connects to the backend at `http://localhost:8080`.

## Environment Variables

### `backend/.env`

| Variable | Description | Example |
| :--- | :--- | :--- |
| `PORT` | Server port (auto-managed by Render in production — omit on Render) | `8080` |
| `CLIENT_URL` | Comma-separated allowed CORS origins (no trailing slash required) | `http://localhost:5173,https://collab-whiteboard-nu.vercel.app` |
| `GEMINI_API_KEY` | Google AI Studio key for `/api/ai/guide` and `/api/ai/grade` | `AIza...` |
| `GEMINI_MODEL` | Optional Gemini model override | `gemini-3.5-flash-lite` |

### `frontend/.env`

| Variable | Description | Example |
| :--- | :--- | :--- |
| `VITE_BACKEND_URL` | Public URL of the backend server (leave empty to use Vite dev proxy) | `http://localhost:8080` |

## Project Structure

```text
Collab-whiteboard/
├── backend/
│   ├── .env.example
│   ├── package.json
│   └── server.js              # Express + Socket.IO server, CORS, rate limiter & Gemini Vision routes
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── AICoachPanel.jsx
│   │   │   ├── Canvas.jsx
│   │   │   ├── Colorpalate.jsx
│   │   │   ├── LoadingScreen.jsx
│   │   │   ├── RoomModal.jsx
│   │   │   ├── SocialFooter.jsx
│   │   │   ├── StatusCard.jsx
│   │   │   ├── ToastProvider.jsx
│   │   │   └── Toolbar.jsx
│   │   ├── pages/
│   │   │   ├── LandingPage.jsx
│   │   │   └── WorkspacePage.jsx
│   │   ├── utils/
│   │   │   └── shapeSnap.js   # Local Magic Shape geometry recognizer
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── vercel.json            # SPA rewrite for /room/:roomId refreshes
│   ├── vite.config.js
│   └── package.json
├── docs/
│   └── banner.png             # README hero banner
└── README.md
```

## Deployment

This project uses a split deployment architecture:

- **Backend on Render:** Root Directory `backend`, Build Command `npm install`, Start Command `npm start`. Set `CLIENT_URL`, `GEMINI_API_KEY`, and `GEMINI_MODEL` (`gemini-3.5-flash-lite`) in Render's Environment tab (leave `PORT` unset).
- **Frontend on Vercel:** Root Directory `frontend`, Framework Preset `Vite`. Set `VITE_BACKEND_URL` to your live Render URL. `frontend/vercel.json` handles SPA rewrites so direct links and refreshes on `/room/:roomId` never 404.

---

&lt;p align=&quot;center&quot;&gt;
  Made with ♥ by &lt;a href=&quot;https://github.com/Kallol-JU/&quot;&gt;Kallol&lt;/a&gt;
&lt;/p&gt;
