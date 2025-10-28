const socket = io();

window.addEventListener("load", () => {
  const canvas = document.querySelector("#canvas");
  const ctx = canvas.getContext("2d");

  const container = document.querySelector(".main-canvas");
  canvas.width = container.offsetWidth;
  canvas.height = container.offsetHeight;

  //the painting brush sizing logic
  let brush = document.querySelector(".toolbar-brush");
  let bSize = document.querySelector("#brush-size");
  let bVal = document.querySelector("#brush-value");

  bSize.onchange = () => {
    bVal.textContent = bSize.value;
  };

  //color selecting logic
  let selectedColor = "black";
  const colorButtons = document.querySelectorAll(".color-btn");
  const blackButton = document.getElementById("black");
  if (blackButton) {
    blackButton.classList.add("active");
  }

  colorButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const currActiveCol = document.querySelector(".color-btn.active");
      if (currActiveCol) {
        currActiveCol.classList.remove("active");
      }

      button.classList.add("active");
      selectedColor = button.id;
    });
  });

  //eraser logic
  let eraser = document.querySelector(".eraser-btn");
  eraser.addEventListener("click", () => {
    const currActiveCol = document.querySelector(".color-btn.active");
    if (currActiveCol) {
      currActiveCol.classList.remove("active");
    }
    selectedColor = "white";
  });

  // save or download logic
  let saveBtn = document.querySelector(".save-btn");
  saveBtn.addEventListener("click", () => {
    const dwnld = document.createElement("a");
    dwnld.href = canvas.toDataURL();
    dwnld.download = "my-img.jpg";
    //now this is the key part, just adding the link and removing , so that it can't be seen on the webpage, but is necessary for some browsers

    document.body.appendChild(dwnld);
    dwnld.click(); //simulates a user clicking on this invisible link, which triggers the download prompt.
    document.body.removeChild(dwnld);
  });

  let painting = false;

  //fixing sizing for the canvas
  function getMousePosi(canvas, e) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
  }

  socket.on("draw-start", (data) => {
    ctx.moveTo(data.x, data.y);
  });

  socket.on("drawing", (data) => {
    ctx.strokeStyle = data.color;
    ctx.lineWidth = data.size;
    ctx.lineCap = "round";
    ctx.lineTo(data.x, data.y);

    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(data.x, data.y);
  });

  function startPosi(e) {
    painting = true;
    const pos = getMousePosi(canvas, e);

    socket.emit("draw-start", pos);

    ctx.moveTo(pos.x, pos.y);
    draw(e);
  }

  function finishedPosi() {
    painting = false;
    ctx.beginPath();
  }

  function draw(e) {
    if (!painting) return;
    const pos = getMousePosi(canvas, e);

    ctx.strokeStyle = selectedColor;
    ctx.lineWidth = bSize.value;
    ctx.lineCap = "round";

    socket.emit("drawing", {
      x: pos.x,
      y: pos.y,
      color: selectedColor,
      size: bSize.value,
    });

    ctx.lineTo(pos.x, pos.y);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(pos.x, pos.y);
  }

  canvas.addEventListener("mousedown", startPosi);
  canvas.addEventListener("mouseup", finishedPosi);
  canvas.addEventListener("mousemove", draw);

  //the clearing screen logic
  let clearBtn = document.querySelector(".clear-btn");
  clearBtn.addEventListener("click", () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  });
});
