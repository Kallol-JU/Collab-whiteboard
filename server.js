const express = require("express");
const app = express();

const path = require("path");
const http = require("http");

app.use(express.static(path.join(__dirname, "client", "dist")));

const server = http.createServer(app);

const { Server } = require("socket.io");

const io = new Server(server, {
  cors: {
    origin: true,
    methods: ["GET", "POST"],
    credentials: true,
  },
});

const roomDrawings = new Map();

io.on("connection", (socket) => {
  // ----------------------------------------
  // Join room
  // ----------------------------------------

  socket.on("join-room", (roomId) => {
    if (!roomId) {
      return;
    }

    socket.join(roomId);
    socket.room = roomId;

    // Create history for this room if necessary
    if (!roomDrawings.has(roomId)) {
      roomDrawings.set(roomId, []);
    }

    const roomSize = io.sockets.adapter.rooms.get(roomId)?.size ?? 0;

    // #region agent log
    fetch("http://127.0.0.1:7340/ingest/f842349c-0e61-4581-97eb-01a09088007d", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Debug-Session-Id": "54fe44",
      },
      body: JSON.stringify({
        sessionId: "54fe44",
        runId: "pre-fix",
        hypothesisId: "A",
        location: "server.js:join-room",
        message: "socket joined room",
        data: {
          socketId: socket.id,
          roomId,
          roomSize,
          historyLen: roomDrawings.get(roomId)?.length ?? 0,
        },
        timestamp: Date.now(),
      }),
    }).catch(() => {});
    // #endregion

    // Send existing drawing history ONLY
    // to the newly joined user.
    socket.emit("canvas-history", roomDrawings.get(roomId));
  });

  // ----------------------------------------
  // Leave room
  // ----------------------------------------

  socket.on("leave-room", () => {
    const room = socket.room;

    if (room) {
      socket.leave(room);
    }

    socket.room = null;
  });

  // ----------------------------------------
  // Start a new stroke
  // ----------------------------------------

  socket.on("draw-start", (data) => {
    const room = socket.room;

    if (!room) {
      // #region agent log
      fetch(
        "http://127.0.0.1:7340/ingest/f842349c-0e61-4581-97eb-01a09088007d",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "X-Debug-Session-Id": "54fe44",
          },
          body: JSON.stringify({
            sessionId: "54fe44",
            runId: "pre-fix",
            hypothesisId: "A",
            location: "server.js:draw-start",
            message: "draw-start dropped no room",
            data: {
              socketId: socket.id,
              xType: typeof data?.x,
              yType: typeof data?.y,
            },
            timestamp: Date.now(),
          }),
        },
      ).catch(() => {});
      // #endregion
      return;
    }

    if (typeof data?.x !== "number" || typeof data?.y !== "number") {
      return;
    }

    // Create a new stroke.
    const stroke = {
      start: {
        x: data.x,
        y: data.y,
      },

      points: [],
    };

    // Make sure room history exists.
    if (!roomDrawings.has(room)) {
      roomDrawings.set(room, []);
    }

    // Add the new stroke to the room history.
    roomDrawings.get(room).push(stroke);

    // Remember the current stroke for this socket.
    socket.currentStroke = stroke;

    // Tell the other users that a new stroke started.
    const roomSize = io.sockets.adapter.rooms.get(room)?.size ?? 0;
    // #region agent log
    fetch("http://127.0.0.1:7340/ingest/f842349c-0e61-4581-97eb-01a09088007d", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Debug-Session-Id": "54fe44",
      },
      body: JSON.stringify({
        sessionId: "54fe44",
        runId: "pre-fix",
        hypothesisId: "B",
        location: "server.js:draw-start",
        message: "draw-start broadcast",
        data: { socketId: socket.id, room, roomSize, x: data.x, y: data.y },
        timestamp: Date.now(),
      }),
    }).catch(() => {});
    // #endregion
    socket.to(room).emit("draw-start", data);
  });

  // ----------------------------------------
  // Drawing points
  // ----------------------------------------

  socket.on("drawing", (data) => {
    const room = socket.room;

    if (!room) {
      return;
    }

    if (typeof data?.x !== "number" || typeof data?.y !== "number") {
      return;
    }

    /*
     * If somehow a drawing event arrives without
     * a draw-start event, create a stroke anyway.
     */

    if (!socket.currentStroke) {
      const fallbackStroke = {
        start: {
          x: data.x,
          y: data.y,
        },

        points: [],
      };

      if (!roomDrawings.has(room)) {
        roomDrawings.set(room, []);
      }

      roomDrawings.get(room).push(fallbackStroke);

      socket.currentStroke = fallbackStroke;
    }

    // Store this drawing point.
    socket.currentStroke.points.push({
      x: data.x,
      y: data.y,
      color: data.color || "black",
      size: typeof data.size === "number" ? data.size : 5,
    });

    // Send the drawing point to everyone else.
    if (!socket._dbgDrawCount) socket._dbgDrawCount = 0;
    socket._dbgDrawCount += 1;
    if (socket._dbgDrawCount <= 3) {
      const roomSize = io.sockets.adapter.rooms.get(room)?.size ?? 0;
      // #region agent log
      fetch(
        "http://127.0.0.1:7340/ingest/f842349c-0e61-4581-97eb-01a09088007d",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "X-Debug-Session-Id": "54fe44",
          },
          body: JSON.stringify({
            sessionId: "54fe44",
            runId: "pre-fix",
            hypothesisId: "B",
            location: "server.js:drawing",
            message: "drawing broadcast",
            data: {
              socketId: socket.id,
              room,
              roomSize,
              drawCount: socket._dbgDrawCount,
              xType: typeof data.x,
              hasColor: !!data.color,
            },
            timestamp: Date.now(),
          }),
        },
      ).catch(() => {});
      // #endregion
    }
    socket.to(room).emit("drawing", data);
  });

  // ----------------------------------------
  // End current stroke
  // ----------------------------------------

  socket.on("stroke-end", () => {
    socket.currentStroke = null;
  });

  // ----------------------------------------
  // Disconnect
  // ----------------------------------------

  socket.on("disconnect", () => {
    socket.room = null;
    socket.currentStroke = null;
  });
});

app.use((req, res) => {
  res.sendFile(path.join(__dirname, "client", "dist", "index.html"));
});

const PORT = process.env.PORT || 8080;

server.listen(PORT, () => {
  console.log(`server started on port ${PORT}`);
});
