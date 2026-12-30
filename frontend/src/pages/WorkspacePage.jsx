import { useCallback, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { io } from "socket.io-client";

import Toolbar from "../components/Toolbar";
import Canvas from "../components/Canvas";
import RoomModal from "../components/RoomModal";
import StatusCard from "../components/StatusCard";
import SocialFooter from "../components/SocialFooter";
import { useToast } from "../components/ToastProvider";

function WorkspacePage() {
  const { roomId: urlRoomId } = useParams();
  const navigate = useNavigate();
  const toast = useToast();

  const [selectedColor, setSelectedColor] = useState("black");
  const [brushSize, setBrushSize] = useState(5);
  const [showRoomModal, setShowRoomModal] = useState(false);
  const [socket, setSocket] = useState(null);

  const currentRoom = urlRoomId || null;

  useEffect(() => {
    const backendUrl = import.meta.env.VITE_BACKEND_URL || undefined;
    const newSocket = io(backendUrl, {
      path: "/socket.io",
      transports: ["websocket", "polling"],
    });

    setSocket(newSocket);

    return () => {
      newSocket.disconnect();
    };
  }, []);

  // Join / re-join the room whenever URL roomId or socket connection changes
  useEffect(() => {
    if (!socket || !currentRoom) return;

    const joinRoom = () => {
      socket.emit("join-room", currentRoom);
    };

    if (socket.connected) {
      joinRoom();
    }

    socket.on("connect", joinRoom);

    return () => {
      socket.off("connect", joinRoom);
    };
  }, [socket, currentRoom]);

  const handleCopyInviteLink = useCallback(async () => {
    if (!currentRoom) return;
    const inviteUrl = `${window.location.origin}/room/${currentRoom}`;

    try {
      await navigator.clipboard.writeText(inviteUrl);
      toast.success("Invite link copied to clipboard!");
    } catch {
      toast.info(`Share this room ID: ${currentRoom}`);
    }
  }, [currentRoom, toast]);

  const handleColorChange = (color) => {
    setSelectedColor(color);
  };

  const handleEraser = () => {
    setSelectedColor("white");
  };

  const handleClear = () => {
    window.dispatchEvent(new Event("clear-canvas"));
    toast.info("Canvas cleared.");
  };

  const handleDownload = () => {
    window.dispatchEvent(new Event("download-canvas"));
    toast.success("Drawing downloaded!");
  };

  const handleCreateRoom = () => {
    const newRoomId = crypto.randomUUID();
    setShowRoomModal(false);
    toast.success("Room created! Click Invite to share the link.");
    navigate(`/room/${newRoomId}`);
  };

  const handleJoinRoom = (roomId) => {
    setShowRoomModal(false);
    toast.info(`Joining room #${roomId.slice(0, 8)}…`);
    navigate(`/room/${roomId}`);
  };

  const handleLeaveRoom = () => {
    if (!currentRoom) return;

    if (socket) {
      socket.emit("leave-room");
    }

    toast.info("You left the room.");
    navigate("/draw");
  };

  return (
    <div className="workspace relative flex h-screen w-screen overflow-hidden">
      <main className="relative h-full w-full p-5 pt-24">
        <Canvas
          socket={socket}
          selectedColor={selectedColor}
          brushSize={brushSize}
          currentRoom={currentRoom}
        />

        <div className="absolute bottom-6 left-7">
          <StatusCard
            socket={socket}
            roomId={currentRoom}
            onCopyRoomId={handleCopyInviteLink}
          />
        </div>

        <div className="absolute bottom-6 right-7">
          <SocialFooter />
        </div>
      </main>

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
            onOpenRoom={() => setShowRoomModal(true)}
            onCopyLink={handleCopyInviteLink}
            onLeaveRoom={handleLeaveRoom}
            isInRoom={currentRoom !== null}
          />
        </div>
      </div>

      <RoomModal
        isOpen={showRoomModal}
        onClose={() => setShowRoomModal(false)}
        onCreateRoom={handleCreateRoom}
        onJoinRoom={handleJoinRoom}
      />
    </div>
  );
}

export default WorkspacePage;
