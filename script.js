window.addEventListener("load" , ()=> {
    const canvas = document.querySelector("#canvas");
    const ctx = canvas.getContext("2d");

    const container = document.querySelector('.main-canvas');
    canvas.width = container.offsetWidth;
    canvas.height = container.offsetHeight;

    //the painting brush sizing logic
    let brush = document.querySelector(".toolbar-brush");
    let bSize = document.querySelector("#brush-size");
    let bVal = document.querySelector("#brush-value");

    bSize.onchange = ()=>{
        bVal.textContent = bSize.value;
    }


    //color selecting logic
    let selectedColor = "black";
    const colorButtons = document.querySelectorAll(".color-btn");
    const blackButton = document.getElementById("black");
    if (blackButton) {
        blackButton.classList.add('active');
    } 

    colorButtons.forEach(button =>{
        button.addEventListener("click" , ()=>{
            const currActiveCol = document.querySelector(".color-btn.active");
            if(currActiveCol){
                currActiveCol.classList.remove("active");
            }

            button.classList.add("active");
            selectedColor = button.id;
        })
    });


    //eraser logic
    let eraser = document.querySelector(".eraser-btn");
    eraser.addEventListener("click" , ()=>{
        const currActiveCol = document.querySelector(".color-btn.active");
        if(currActiveCol){
            currActiveCol.classList.remove("active");
        }
        selectedColor = "white";
    });

    


    let painting = false;

    //fixing sizing for the canvas
    function getMousePosi(canvas, e) {
        const rect = canvas.getBoundingClientRect();
        return {
            x: e.clientX - rect.left,
            y: e.clientY - rect.top
        };
    }

    function startPosi(e) {
        painting = true;
        const pos = getMousePosi(canvas, e);
        ctx.moveTo(pos.x , pos.y);
        draw(e);
    }

    function finishedPosi() {
        painting = false;
        ctx.beginPath(); 
    }

    function draw(e){
        if(!painting) return;
        const pos = getMousePosi(canvas, e);
        ctx.strokeStyle = selectedColor;
        ctx.lineWidth = bSize.value;
        ctx.lineCap = "round";

        ctx.lineTo(pos.x, pos.y);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(pos.x , pos.y);
    }

    canvas.addEventListener("mousedown" , startPosi);
    canvas.addEventListener("mouseup" , finishedPosi);
    canvas.addEventListener("mousemove" , draw);

    //the clearing screen logic
    let clearBtn = document.querySelector(".clear-btn");
    clearBtn.addEventListener("click" , ()=>{
        ctx.clearRect(0 ,0, canvas.width , canvas.height);
    })

});



