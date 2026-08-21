# Collab-On-Canvas

A modern real-time collaborative whiteboard application built with **React, Tailwind CSS, Node.js, Express, Socket.IO, and the HTML5 Canvas API**.

The application allows users to draw privately in Solo Mode or create and join rooms to collaborate on the same whiteboard in real time.

## Live Demo

https://collab-whiteboard-ysad.onrender.com

---

## Features

### Real-Time Collaboration

Drawings are synchronized between users in the same room using Socket.IO.

### Private Solo Mode

Users can draw privately without joining a room. Drawing data is only shared with other users after joining a collaboration room.

### Room-Based Collaboration

Users can:

- Create a new room with a unique Room ID
- Join an existing room using a Room ID
- Leave the room at any time
- Continue using the whiteboard privately after leaving

### Drawing Tools

- Multiple brush colors
- Adjustable brush size
- Real eraser using the Canvas compositing API
- Clear the entire canvas
- Download the current drawing
- Pointer Events for mouse, touch, and stylus interaction
- Canvas resizing while preserving existing drawings

### Collaborative Canvas History

When a user joins an existing room, previously stored drawing strokes can be synchronized to the new participant.

### Modern User Interface

The frontend includes:

- Floating toolbar
- Responsive layout
- Modern Tailwind CSS styling
- Connection status indicator
- Room creation/joining modal
- Social media links
- Responsive canvas workspace

---

## Tech Stack

### Frontend

- React
- Vite
- Tailwind CSS
- Lucide React
- HTML5 Canvas API
- JavaScript (ES6+)

### Backend

- Node.js
- Express.js
- Socket.IO

### Real-Time Communication

- Socket.IO
- WebSocket-based communication
- Room-based collaboration
- Canvas drawing synchronization
- Canvas history synchronization

---

## Project Structure

```text
Collab-Whiteboard/
│
├── client/
│   ├── src/
│   │   ├── assets/
│   │   │
│   │   ├── components/
│   │   │   ├── Canvas.jsx
│   │   │   ├── Colorpalate.jsx
│   │   │   ├── RoomModal.jsx
│   │   │   ├── SocialFooter.jsx
│   │   │   ├── StatusCard.jsx
│   │   │   └── Toolbar.jsx
│   │   │
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   │
│   ├── public/
│   ├── index.html
│   ├── package.json
│   ├── package-lock.json
│   └── vite.config.js
│
├── server.js
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

---

## How It Works

### 1. Solo Drawing

Open the application and start drawing immediately.

Users can select a color, adjust the brush size, or use the eraser.

Drawing remains local until the user joins a collaboration room.

### 2. Create a Room

Click the **Room** button.

Choose the option to create a new room.

A unique Room ID is generated and displayed.

Share the Room ID with another user.

### 3. Join a Room

Click the **Room** button and enter the Room ID provided by another user.

Once joined, drawing activity is synchronized between users in that room.

Users joining an existing room can also receive the previously stored drawing history.

### 4. Leave a Room

Click the **Leave** button to leave the current room.

After leaving, the user can continue drawing privately in Solo Mode.

---

## Canvas Architecture

The whiteboard uses the native **HTML5 Canvas API** for drawing.

React manages the application state and user interface, while the Canvas API handles the actual drawing operations.

The application uses:

- `useRef` for maintaining the Canvas DOM reference
- `useEffect` for Canvas and Socket.IO event handling
- Pointer Events for mouse, touch, and stylus input
- Canvas compositing for the real eraser
- `ResizeObserver` for responsive Canvas resizing

The Canvas resize logic also preserves the existing drawing when the browser or drawing area is resized.

---

## Real-Time Architecture

Socket.IO is used to handle real-time communication between users.

The basic communication flow is:

```text
User A
   │
   │ drawing event
   ▼
Socket.IO Server
   │
   │ broadcast
   ▼
User B
```

Room-based communication ensures that drawing events are only shared with users inside the same room.

The server also maintains drawing history for active rooms so that users joining later can receive previously created strokes.

---

## Running the Project Locally

### Prerequisites

Make sure you have:

- Node.js
- npm
- Git

installed on your system.

---

### 1. Clone the Repository

```bash
git clone https://github.com/Kallol-JU/Collab-whiteboard.git
```

### 2. Navigate to the Project

```bash
cd Collab-whiteboard
```

---

### 3. Install Backend Dependencies

From the project root:

```bash
npm install
```

---

### 4. Install Frontend Dependencies

```bash
cd client
npm install
```

---

## Development Mode

### Start the React Development Server

From the `client` directory:

```bash
npm run dev
```

Vite will start the React development server, normally at:

```text
http://localhost:5173
```

### Start the Backend

Open another terminal and navigate to the project root:

```bash
cd Collab-whiteboard
```

Then run:

```bash
node server.js
```

The Express and Socket.IO server runs on:

```text
http://localhost:8080
```

During development, Vite handles the React development frontend while the Node.js server handles Socket.IO communication.

---

## Production Build

To create the production React build:

```bash
cd client
npm run build
```

The production files are generated inside:

```text
client/dist/
```

The Express server serves this production build.

To test the production version locally:

```bash
cd ..
node server.js
```

Then open:

```text
http://localhost:8080
```

---

## Deployment

The application is deployed using **Render**.

The production deployment uses the Node.js server to serve the React production build and handle Socket.IO connections.

### Build Command

```bash
npm install && cd client && npm install && npm run build
```

### Start Command

```bash
npm start
```

The root `package.json` runs:

```bash
node server.js
```

The server serves the React production build from:

```text
client/dist/
```

---

## Collaboration Flow

```text
                ┌──────────────────┐
                │   React Client   │
                │                  │
                │  Canvas + UI     │
                └────────┬─────────┘
                         │
                         │ Socket.IO
                         ▼
                ┌──────────────────┐
                │  Node + Express  │
                │                  │
                │    Socket.IO     │
                │      Server      │
                └────────┬─────────┘
                         │
                  ┌──────┴──────┐
                  │             │
                  ▼             ▼
               User A        User B
              Room: ABC     Room: ABC
```

Users inside the same room receive each other's drawing events in real time.

---

## Future Improvements

Some possible future improvements include:

- Persistent drawing history using MongoDB
- User authentication
- Multiple whiteboard sessions
- Undo and redo functionality
- Advanced drawing tools
- Shape tools
- Text tools
- Better mobile drawing support
- Room expiration and cleanup
- Saving and restoring previous whiteboards

---

## Author

**Kallol Mukherjee**

### GitHub

https://github.com/Kallol-JU/

### LinkedIn

https://www.linkedin.com/in/kallol-mukherjee-444124389/

### Instagram

https://www.instagram.com/whomukherjee/

---

## Live Project

**Collab-On-Canvas**

https://collab-whiteboard-ysad.onrender.com

---

## License

This project is licensed under the ISC License.
