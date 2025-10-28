const express = require("express");
const app = express();

const path = require("path");
const http = require("http");

app.use(express.static(path.join(__dirname, "public")));

const server = http.createServer(app);
const { Server } = require("socket.io");

const io = new Server(server);

io.on("connection", (socket) => {
  socket.on("draw-start", (data) => {
    socket.broadcast.emit("draw-start", data);
  });

  socket.on("drawing", (data) => {
    socket.broadcast.emit("drawing", data);
  });
});

app.get("/", (req, res) => {
  res.sendFile("./public/index.html");
});

server.listen(8080, () => {
  console.log("server started");
});
