import { useEffect, useRef } from "react";

function Canvas({
  socket = null,
  selectedColor = "black",
  brushSize = 5,
  currentRoom = null,
}) {
  const canvasRef = useRef(null);

  // Keep the latest values available to event handlers
  const selectedColorRef = useRef(selectedColor);
  const brushSizeRef = useRef(brushSize);
  const currentRoomRef = useRef(currentRoom);

  useEffect(() => {
    selectedColorRef.current = selectedColor;
  }, [selectedColor]);

  useEffect(() => {
    brushSizeRef.current = brushSize;
  }, [brushSize]);

  useEffect(() => {
    currentRoomRef.current = currentRoom;
  }, [currentRoom]);

  useEffect(() => {
    const canvas = canvasRef.current;

    if (!canvas) return;

    const ctx = canvas.getContext("2d");

    if (!ctx) return;

    const container = canvas.parentElement;

    if (!container) return;

    // --------------------------------
    // Canvas resize
    // --------------------------------

    const resizeCanvas = () => {
      const width = container.offsetWidth;
      const height = container.offsetHeight;

      if (width <= 0 || height <= 0) {
        return;
      }

      if (canvas.width === width && canvas.height === height) {
        return;
      }

      const oldWidth = canvas.width;
      const oldHeight = canvas.height;

      const imageData =
        oldWidth > 0 && oldHeight > 0 ? canvas.toDataURL() : null;

      canvas.width = width;
      canvas.height = height;

      ctx.globalCompositeOperation = "source-over";

      if (!imageData) {
        return;
      }

      const image = new Image();

      image.onload = () => {
        const scaleX = width / oldWidth;
        const scaleY = height / oldHeight;

        ctx.drawImage(
          image,
          0,
          0,
          oldWidth,
          oldHeight,
          0,
          0,
          oldWidth * scaleX,
          oldHeight * scaleY,
        );
      };

      image.src = imageData;
    };

    resizeCanvas();

    let painting = false;

    // --------------------------------
    // Pointer position
    // --------------------------------

    function getPointerPos(e) {
      const rect = canvas.getBoundingClientRect();

      return {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      };
    }

    // --------------------------------
    // Draw a single stroke
    // --------------------------------

    function renderStroke(stroke) {
      if (!stroke || !stroke.start) {
        return;
      }

      const { start, points = [] } = stroke;

      if (typeof start.x !== "number" || typeof start.y !== "number") {
        return;
      }

      // Start the stroke
      ctx.beginPath();
      ctx.moveTo(start.x, start.y);

      // Draw every point belonging to this stroke
      points.forEach((point) => {
        if (typeof point.x !== "number" || typeof point.y !== "number") {
          return;
        }

        if (point.color === "white") {
          ctx.globalCompositeOperation = "destination-out";
        } else {
          ctx.globalCompositeOperation = "source-over";

          ctx.strokeStyle = point.color || "black";
        }

        ctx.lineWidth = typeof point.size === "number" ? point.size : 5;

        ctx.lineCap = "round";

        ctx.lineTo(point.x, point.y);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(point.x, point.y);
      });
    }

    // --------------------------------
    // Receive canvas history
    // --------------------------------

    const handleCanvasHistory = (history) => {
      // #region agent log
      fetch('http://127.0.0.1:7340/ingest/f842349c-0e61-4581-97eb-01a09088007d',{method:'POST',headers:{'Content-Type':'application/json','X-Debug-Session-Id':'54fe44'},body:JSON.stringify({sessionId:'54fe44',runId:'pre-fix',hypothesisId:'D',location:'Canvas.jsx:handleCanvasHistory',message:'received canvas-history',data:{isArray:Array.isArray(history),len:Array.isArray(history)?history.length:-1,canvasW:canvas.width,canvasH:canvas.height,socketId:socket?.id},timestamp:Date.now()})}).catch(()=>{});
      // #endregion
      if (!Array.isArray(history)) {
        return;
      }

      /*
       * Clear the current canvas before rendering
       * the history received from the server.
       */

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      ctx.globalCompositeOperation = "source-over";

      /*
       * Reconstruct every stroke in the same
       * order in which it was created.
       */

      history.forEach((stroke) => {
        renderStroke(stroke);
      });

      // Always return to normal drawing mode.
      ctx.globalCompositeOperation = "source-over";
    };

    // --------------------------------
    // Remote drawing start
    // --------------------------------

    const handleDrawStart = (data) => {
      // #region agent log
      fetch('http://127.0.0.1:7340/ingest/f842349c-0e61-4581-97eb-01a09088007d',{method:'POST',headers:{'Content-Type':'application/json','X-Debug-Session-Id':'54fe44'},body:JSON.stringify({sessionId:'54fe44',runId:'pre-fix',hypothesisId:'B',location:'Canvas.jsx:handleDrawStart',message:'received remote draw-start',data:{x:data?.x,y:data?.y,xType:typeof data?.x,socketId:socket?.id,room:currentRoomRef.current},timestamp:Date.now()})}).catch(()=>{});
      // #endregion
      if (typeof data?.x !== "number" || typeof data?.y !== "number") {
        return;
      }

      ctx.beginPath();
      ctx.moveTo(data.x, data.y);
    };

    // --------------------------------
    // Remote drawing
    // --------------------------------

    let remoteDrawLogCount = 0;
    const handleDrawing = (data) => {
      if (remoteDrawLogCount < 3) {
        remoteDrawLogCount += 1;
        // #region agent log
        fetch('http://127.0.0.1:7340/ingest/f842349c-0e61-4581-97eb-01a09088007d',{method:'POST',headers:{'Content-Type':'application/json','X-Debug-Session-Id':'54fe44'},body:JSON.stringify({sessionId:'54fe44',runId:'pre-fix',hypothesisId:'B',location:'Canvas.jsx:handleDrawing',message:'received remote drawing',data:{count:remoteDrawLogCount,xType:typeof data?.x,color:data?.color,socketId:socket?.id,room:currentRoomRef.current},timestamp:Date.now()})}).catch(()=>{});
        // #endregion
      }
      if (!data) {
        return;
      }

      if (typeof data.x !== "number" || typeof data.y !== "number") {
        return;
      }

      if (data.color === "white") {
        ctx.globalCompositeOperation = "destination-out";
      } else {
        ctx.globalCompositeOperation = "source-over";

        ctx.strokeStyle = data.color || "black";
      }

      ctx.lineWidth = typeof data.size === "number" ? data.size : 5;

      ctx.lineCap = "round";

      ctx.lineTo(data.x, data.y);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(data.x, data.y);
    };

    // --------------------------------
    // Pointer down
    // --------------------------------

    function startDrawing(e) {
      e.preventDefault();

      painting = true;

      canvas.setPointerCapture(e.pointerId);

      const pos = getPointerPos(e);

      // Tell other users that a new stroke started
      if (currentRoomRef.current && socket) {
        // #region agent log
        fetch('http://127.0.0.1:7340/ingest/f842349c-0e61-4581-97eb-01a09088007d',{method:'POST',headers:{'Content-Type':'application/json','X-Debug-Session-Id':'54fe44'},body:JSON.stringify({sessionId:'54fe44',runId:'pre-fix',hypothesisId:'A',location:'Canvas.jsx:startDrawing',message:'emit draw-start',data:{room:currentRoomRef.current,connected:socket.connected,socketId:socket.id,x:pos.x,y:pos.y,xType:typeof pos.x},timestamp:Date.now()})}).catch(()=>{});
        // #endregion
        socket.emit("draw-start", pos);
      }

      // Start local stroke
      ctx.beginPath();
      ctx.moveTo(pos.x, pos.y);

      draw(e);
    }

    // --------------------------------
    // Pointer move
    // --------------------------------

    function draw(e) {
      if (!painting) {
        return;
      }

      e.preventDefault();

      const pos = getPointerPos(e);

      const color = selectedColorRef.current;
      const size = brushSizeRef.current;

      // --------------------------------
      // Drawing / eraser mode
      // --------------------------------

      if (color === "white") {
        ctx.globalCompositeOperation = "destination-out";
      } else {
        ctx.globalCompositeOperation = "source-over";

        ctx.strokeStyle = color;
      }

      ctx.lineWidth = size;
      ctx.lineCap = "round";

      // --------------------------------
      // Send drawing to other users
      // --------------------------------

      if (currentRoomRef.current && socket) {
        socket.emit("drawing", {
          x: pos.x,
          y: pos.y,
          color,
          size,
        });
      }

      // --------------------------------
      // Draw locally
      // --------------------------------

      ctx.lineTo(pos.x, pos.y);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(pos.x, pos.y);
    }

    // --------------------------------
    // Pointer up
    // --------------------------------

    function finishDrawing(e) {
      painting = false;

      ctx.beginPath();

      ctx.globalCompositeOperation = "source-over";

      // Tell the server that this stroke has finished.
      if (currentRoomRef.current && socket) {
        socket.emit("stroke-end");
      }

      if (e.pointerId !== undefined && canvas.hasPointerCapture(e.pointerId)) {
        canvas.releasePointerCapture(e.pointerId);
      }
    }

    // --------------------------------
    // Pointer events
    // --------------------------------

    canvas.addEventListener("pointerdown", startDrawing);

    canvas.addEventListener("pointermove", draw);

    canvas.addEventListener("pointerup", finishDrawing);

    canvas.addEventListener("pointercancel", finishDrawing);

    // --------------------------------
    // Socket.IO events
    // --------------------------------

    if (socket) {
      socket.on("canvas-history", handleCanvasHistory);

      socket.on("draw-start", handleDrawStart);

      socket.on("drawing", handleDrawing);
    }

    // --------------------------------
    // Resize observer
    // --------------------------------

    const resizeObserver = new ResizeObserver(() => {
      resizeCanvas();
    });

    resizeObserver.observe(container);

    // --------------------------------
    // Clear canvas
    // --------------------------------

    const handleClear = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      ctx.globalCompositeOperation = "source-over";
    };

    // --------------------------------
    // Download canvas
    // --------------------------------

    const handleDownload = () => {
      const link = document.createElement("a");

      link.href = canvas.toDataURL();

      link.download = "my-img.jpg";

      link.click();
    };

    window.addEventListener("clear-canvas", handleClear);

    window.addEventListener("download-canvas", handleDownload);

    // --------------------------------
    // Cleanup
    // --------------------------------

    return () => {
      canvas.removeEventListener("pointerdown", startDrawing);

      canvas.removeEventListener("pointermove", draw);

      canvas.removeEventListener("pointerup", finishDrawing);

      canvas.removeEventListener("pointercancel", finishDrawing);

      window.removeEventListener("clear-canvas", handleClear);

      window.removeEventListener("download-canvas", handleDownload);

      if (socket) {
        socket.off("canvas-history", handleCanvasHistory);

        socket.off("draw-start", handleDrawStart);

        socket.off("drawing", handleDrawing);
      }

      resizeObserver.disconnect();
    };
  }, [socket]);

  return (
    <div className="canvas-surface">
      <canvas
        ref={canvasRef}
        className="block h-full w-full cursor-crosshair touch-none"
      />
    </div>
  );
}

export default Canvas;
