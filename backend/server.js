const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();

// Parse comma-separated allowed origins from CLIENT_URL and strip any trailing slashes
const normalizeOrigin = (origin) => origin.trim().replace(/\/+$/, "");

const allowedOrigins = process.env.CLIENT_URL
  ? process.env.CLIENT_URL.split(",").map(normalizeOrigin).filter(Boolean)
  : true;

const isOriginAllowed = (origin) => {
  if (!origin) return false;
  if (allowedOrigins === true) return true;
  return allowedOrigins.includes(normalizeOrigin(origin));
};

// CORS headers for HTTP endpoints (health check, future REST routes)
app.use((req, res, next) => {
  const origin = req.headers.origin;

  if (isOriginAllowed(origin)) {
    res.setHeader("Access-Control-Allow-Origin", origin);
    res.setHeader("Vary", "Origin");
  }

  res.setHeader("Access-Control-Allow-Methods", "GET,POST,OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  res.setHeader("Access-Control-Allow-Credentials", "true");

  if (req.method === "OPTIONS") {
    return res.sendStatus(204);
  }
  next();
});

app.get("/", (req, res) => {
  res.json({ status: "ok", service: "collab-whiteboard-backend" });
});

app.get("/health", (req, res) => {
  res.status(200).json({ status: "healthy" });
});

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: (origin, callback) => {
      if (!origin || isOriginAllowed(origin)) {
        return callback(null, true);
      }
      return callback(new Error("Not allowed by CORS"));
    },
    methods: ["GET", "POST"],
    credentials: true,
  },
});

const roomDrawings = new Map();

io.on("connection", (socket) => {
  socket.on("join-room", (roomId) => {
    if (!roomId) {
      return;
    }

    socket.join(roomId);
    socket.room = roomId;

    if (!roomDrawings.has(roomId)) {
      roomDrawings.set(roomId, []);
    }

    socket.emit("canvas-history", roomDrawings.get(roomId));
  });

  socket.on("leave-room", () => {
    const room = socket.room;

    if (room) {
      socket.leave(room);
    }

    socket.room = null;
  });

  socket.on("draw-start", (data) => {
    const room = socket.room;

    if (!room) {
      return;
    }

    if (typeof data?.x !== "number" || typeof data?.y !== "number") {
      return;
    }

    const stroke = {
      start: {
        x: data.x,
        y: data.y,
      },
      points: [],
    };

    if (!roomDrawings.has(room)) {
      roomDrawings.set(room, []);
    }

    roomDrawings.get(room).push(stroke);
    socket.currentStroke = stroke;

    socket.to(room).emit("draw-start", data);
  });

  socket.on("drawing", (data) => {
    const room = socket.room;

    if (!room) {
      return;
    }

    if (typeof data?.x !== "number" || typeof data?.y !== "number") {
      return;
    }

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

    socket.currentStroke.points.push({
      x: data.x,
      y: data.y,
      color: data.color || "black",
      size: typeof data.size === "number" ? data.size : 5,
    });

    socket.to(room).emit("drawing", data);
  });

  socket.on("stroke-end", () => {
    socket.currentStroke = null;
  });

  socket.on("disconnect", () => {
    socket.room = null;
    socket.currentStroke = null;
  });
});

const PORT = process.env.PORT || 8080;

server.listen(PORT, () => {
  console.log(`server started on port ${PORT}`);
});