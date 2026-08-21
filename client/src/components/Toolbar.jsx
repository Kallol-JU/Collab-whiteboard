import { Download, LogOut, Trash2, Users } from "lucide-react";

import Colorpalate from "./Colorpalate";

function Toolbar({
  brushSize = 5,
  onBrushSizeChange,
  selectedColor = "black",
  onColorChange,
  onEraser,
  onClear,
  onDownload,
  onOpenRoom,
  onLeaveRoom,
  isInRoom = false,
}) {
  return (
    <div
      className="
        flex
        max-w-[calc(100vw-32px)]
        items-center
        gap-1.5
        overflow-x-auto
        rounded-[20px]
        border
        border-white/80
        bg-white/95
        px-2.5
        py-2
        shadow-[0_10px_35px_rgba(15,23,42,0.10)]
        backdrop-blur-xl
        scrollbar-none
      "
    >
      {/* -------------------------------- */}
      {/* Brand                            */}
      {/* -------------------------------- */}

      <div className="flex shrink-0 items-center gap-2 px-1.5">
        <div
          className="
            flex
            h-8
            w-8
            items-center
            justify-center
            rounded-[10px]
            bg-slate-900
            text-xs
            font-semibold
            text-white
            shadow-sm
          "
        >
          C
        </div>

        <span className="hidden whitespace-nowrap text-sm font-semibold tracking-tight text-slate-700 sm:inline">
          Collab-On-Canvas
        </span>
      </div>

      <div className="mx-0.5 h-7 w-px shrink-0 bg-slate-200/80" />

      {/* -------------------------------- */}
      {/* Colors                           */}
      {/* -------------------------------- */}

      <div className="shrink-0">
        <Colorpalate
          selectedColor={selectedColor}
          onColorChange={onColorChange}
          onEraser={onEraser}
        />
      </div>

      <div className="mx-0.5 h-7 w-px shrink-0 bg-slate-200/80" />

      {/* -------------------------------- */}
      {/* Brush size                       */}
      {/* -------------------------------- */}

      <div className="flex shrink-0 items-center gap-1.5 px-1">
        <input
          type="range"
          min="1"
          max="50"
          value={brushSize}
          onChange={(e) => onBrushSizeChange?.(Number(e.target.value))}
          aria-label="Brush size"
          title="Brush size"
          className="
            h-1.5
            w-16
            cursor-pointer
            appearance-none
            rounded-full
            bg-slate-200
            accent-slate-800
            sm:w-24
          "
        />

        <span className="w-5 text-center text-[11px] font-medium text-slate-400">
          {brushSize}
        </span>
      </div>

      <div className="mx-0.5 h-7 w-px shrink-0 bg-slate-200/80" />

      {/* -------------------------------- */}
      {/* Clear                            */}
      {/* -------------------------------- */}

      <button
        type="button"
        onClick={onClear}
        title="Clear canvas"
        aria-label="Clear canvas"
        className="
          flex
          h-8
          w-8
          shrink-0
          items-center
          justify-center
          rounded-[9px]
          text-slate-400
          transition-all
          duration-150
          hover:bg-rose-50
          hover:text-rose-500
          active:scale-90
        "
      >
        <Trash2 size={16} strokeWidth={1.8} />
      </button>

      {/* -------------------------------- */}
      {/* Download                         */}
      {/* -------------------------------- */}

      <button
        type="button"
        onClick={onDownload}
        title="Download drawing"
        aria-label="Download drawing"
        className="
          flex
          h-8
          w-8
          shrink-0
          items-center
          justify-center
          rounded-[9px]
          text-slate-400
          transition-all
          duration-150
          hover:bg-slate-100
          hover:text-slate-700
          active:scale-90
        "
      >
        <Download size={16} strokeWidth={1.8} />
      </button>

      <div className="mx-0.5 h-7 w-px shrink-0 bg-slate-200/80" />

      {/* -------------------------------- */}
      {/* Room                             */}
      {/* -------------------------------- */}

      <button
        type="button"
        onClick={onOpenRoom}
        title="Create or join a room"
        className="
          flex
          h-8
          shrink-0
          items-center
          gap-1.5
          rounded-[9px]
          bg-slate-900
          px-2.5
          text-xs
          font-medium
          text-white
          shadow-sm
          transition-all
          duration-150
          hover:bg-slate-800
          hover:shadow-md
          active:scale-95
          sm:px-3
        "
      >
        <Users size={15} strokeWidth={1.8} />

        <span>Room</span>
      </button>

      {/* -------------------------------- */}
      {/* Leave                            */}
      {/* -------------------------------- */}

      <button
        type="button"
        onClick={onLeaveRoom}
        disabled={!isInRoom}
        title={isInRoom ? "Leave room" : "You are not in a room"}
        aria-label="Leave room"
        className={`
          flex
          h-8
          w-8
          shrink-0
          items-center
          justify-center
          rounded-[9px]
          transition-all
          duration-150
          active:scale-90
          ${
            isInRoom
              ? "text-slate-400 hover:bg-rose-50 hover:text-rose-500"
              : "cursor-not-allowed text-slate-200"
          }
        `}
      >
        <LogOut size={16} strokeWidth={1.8} />
      </button>
    </div>
  );
}

export default Toolbar;
