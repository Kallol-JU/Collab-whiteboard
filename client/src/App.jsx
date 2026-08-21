import { useEffect, useState } from "react";
import { io } from "socket.io-client";

import Toolbar from "./components/Toolbar";
import Canvas from "./components/Canvas";
import RoomModal from "./components/RoomModal";
import StatusCard from "./components/StatusCard";
import SocialFooter from "./components/SocialFooter";

function App() {
  // -----------------------------
  // Shared application state
  // -----------------------------

  const [selectedColor, setSelectedColor] = useState("black");
  const [brushSize, setBrushSize] = useState(5);
  const [currentRoom, setCurrentRoom] = useState(null);
  const [showRoomModal, setShowRoomModal] = useState(false);
  const [socket, setSocket] = useState(null);

  // -----------------------------
  // Socket.IO connection
  // -----------------------------

  useEffect(() => {
    const newSocket = io({
      path: "/socket.io",
      transports: ["websocket", "polling"],
    });

    setSocket(newSocket);

    return () => {
      newSocket.disconnect();
    };
  }, []);

  // -----------------------------
  // Color
  // -----------------------------

  const handleColorChange = (color) => {
    setSelectedColor(color);
  };

  // -----------------------------
  // Eraser
  // -----------------------------

  const handleEraser = () => {
    setSelectedColor("white");
  };

  // -----------------------------
  // Clear canvas
  // -----------------------------

  const handleClear = () => {
    window.dispatchEvent(new Event("clear-canvas"));
  };

  // -----------------------------
  // Download canvas
  // -----------------------------

  const handleDownload = () => {
    window.dispatchEvent(new Event("download-canvas"));
  };

  // -----------------------------
  // Room modal
  // -----------------------------

  const handleOpenRoom = () => {
    setShowRoomModal(true);
  };

  const handleCloseRoom = () => {
    setShowRoomModal(false);
  };

  // -----------------------------
  // Create room
  // -----------------------------

  const handleCreateRoom = () => {
    if (!socket) {
      alert("Connection to server is not ready.");
      return;
    }

    const newRoomId = crypto.randomUUID();

    socket.emit("join-room", newRoomId);
    // #region agent log
    fetch('http://127.0.0.1:7340/ingest/f842349c-0e61-4581-97eb-01a09088007d',{method:'POST',headers:{'Content-Type':'application/json','X-Debug-Session-Id':'54fe44'},body:JSON.stringify({sessionId:'54fe44',runId:'pre-fix',hypothesisId:'E',location:'App.jsx:handleCreateRoom',message:'client emit join-room create',data:{newRoomId,connected:socket.connected,socketId:socket.id},timestamp:Date.now()})}).catch(()=>{});
    // #endregion

    setCurrentRoom(newRoomId);

    alert(`New Room id is: ${newRoomId}`);

    setShowRoomModal(false);
  };

  // -----------------------------
  // Join room
  // -----------------------------

  const handleJoinRoom = (roomId) => {
    if (!socket) {
      alert("Connection to server is not ready.");
      return;
    }

    socket.emit("join-room", roomId);
    // #region agent log
    fetch('http://127.0.0.1:7340/ingest/f842349c-0e61-4581-97eb-01a09088007d',{method:'POST',headers:{'Content-Type':'application/json','X-Debug-Session-Id':'54fe44'},body:JSON.stringify({sessionId:'54fe44',runId:'pre-fix',hypothesisId:'E',location:'App.jsx:handleJoinRoom',message:'client emit join-room join',data:{roomId,connected:socket.connected,socketId:socket.id},timestamp:Date.now()})}).catch(()=>{});
    // #endregion

    setCurrentRoom(roomId);

    setShowRoomModal(false);
  };

  // -----------------------------
  // Leave room
  // -----------------------------

  const handleLeaveRoom = () => {
    if (!currentRoom) {
      return;
    }

    if (socket) {
      socket.emit("leave-room");
    }

    setCurrentRoom(null);

    alert("You have left the room.");
  };

  return (
    <div className="workspace relative flex h-screen w-screen overflow-hidden">
      {/* -------------------------------- */}
      {/* Main workspace                   */}
      {/* -------------------------------- */}

      <main className="relative h-full w-full p-5 pt-24">
        <Canvas
          socket={socket}
          selectedColor={selectedColor}
          brushSize={brushSize}
          currentRoom={currentRoom}
        />

        {/* -------------------------------- */}
        {/* Connection status                */}
        {/* -------------------------------- */}

        <div className="absolute bottom-6 left-7">
          <StatusCard socket={socket} />
        </div>

        {/* -------------------------------- */}
        {/* Bottom-right branding placeholder */}
        {/* -------------------------------- */}

        <div className="absolute bottom-6 right-7">
          <SocialFooter />
        </div>
      </main>

      {/* -------------------------------- */}
      {/* Floating toolbar                 */}
      {/* -------------------------------- */}

      <div className="pointer-events-none absolute left-1/2 top-5 z-20 -translate-x-1/2">
        <div className="pointer-events-auto">
          <Toolbar
            brushSize={brushSize}
            onBrushSizeChange={setBrushSize}
            selectedColor={selectedColor}
            onColorChange={handleColorChange}
            onEraser={handleEraser}
            onClear={handleClear}
            onDownload={handleDownload}
            onOpenRoom={handleOpenRoom}
            onLeaveRoom={handleLeaveRoom}
            isInRoom={currentRoom !== null}
          />
        </div>
      </div>

      {/* -------------------------------- */}
      {/* Room modal                       */}
      {/* -------------------------------- */}

      <RoomModal
        isOpen={showRoomModal}
        onClose={handleCloseRoom}
        onCreateRoom={handleCreateRoom}
        onJoinRoom={handleJoinRoom}
      />
    </div>
  );
}

export default App;
