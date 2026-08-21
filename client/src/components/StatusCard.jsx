import { useEffect, useState } from "react";
import { Wifi, WifiOff } from "lucide-react";

function StatusCard({ socket }) {
  const [isOnline, setIsOnline] = useState(socket?.connected ?? false);

  useEffect(() => {
    if (!socket) {
      setIsOnline(false);
      return;
    }

    setIsOnline(socket.connected);

    const handleConnect = () => {
      setIsOnline(true);
    };

    const handleDisconnect = () => {
      setIsOnline(false);
    };

    socket.on("connect", handleConnect);
    socket.on("disconnect", handleDisconnect);

    return () => {
      socket.off("connect", handleConnect);
      socket.off("disconnect", handleDisconnect);
    };
  }, [socket]);

  return (
    <div
      className="
        w-[190px]
        rounded-2xl
        border
        border-white/80
        bg-white/80
        px-4
        py-3
        shadow-[0_8px_25px_rgba(15,23,42,0.06)]
        backdrop-blur-xl
      "
    >
      <div className="flex items-center gap-2.5">
        <span
          className={`
            relative
            flex
            h-2.5
            w-2.5
            shrink-0
            rounded-full
            ${isOnline ? "bg-emerald-400" : "bg-rose-400"}
          `}
        >
          {isOnline && (
            <span className="absolute inset-0 animate-ping rounded-full bg-emerald-400 opacity-50" />
          )}
        </span>

        <div className="min-w-0">
          <div className="flex items-center gap-1.5">
            <span className="text-xs font-semibold text-slate-700">
              {isOnline ? "Online" : "Offline"}
            </span>

            {isOnline ? (
              <Wifi size={13} strokeWidth={1.8} className="text-emerald-500" />
            ) : (
              <WifiOff size={13} strokeWidth={1.8} className="text-rose-400" />
            )}
          </div>

          <p className="mt-0.5 truncate text-[11px] text-slate-400">
            {isOnline ? "Ready to collaborate" : "Connection unavailable"}
          </p>
        </div>
      </div>
    </div>
  );
}

export default StatusCard;
