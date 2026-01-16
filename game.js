const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

const BIRD_X_POS = 50;
const BIRD_SIZE = 50;
const MAX_VELOCITY = 30;
const MIN_VELOCITY = -30;

let gameRunning = true;

const bird = {
    x: 0,
    y: (canvas.height / 2) - (BIRD_SIZE/2),
    size: BIRD_SIZE,
    velocity: 5,
    color: "red",

    jump() {
        this.velocity -= 40;
        if(this.velocity < MIN_VELOCITY){
            this.velocity = MIN_VELOCITY;
        }
    }

}

function drawBorder() {
    // then draw a border on top
    ctx.strokeStyle = "black";
    ctx.lineWidth = 2;

    const lw = ctx.lineWidth;
    ctx.strokeRect(lw / 2, lw / 2, canvas.width - lw, canvas.height - lw);
}

function drawBird() {
    ctx.fillStyle = bird.color;
    ctx.fillRect(BIRD_X_POS, bird.y, bird.size, bird.size);
}

function clearCanvas(){
    ctx.clearRect(0, 0, canvas.width, canvas.height);
}

function applyGravity(){
    bird.velocity += 1;
    if (bird.velocity > MAX_VELOCITY){
        bird.velocity = MAX_VELOCITY;
    }
}

function moveBird() {
    bird.y += bird.velocity;
}

function initializeCanvas(){
    canvas.tabIndex = 0;  // make focusable
    canvas.focus();
    canvas.addEventListener("keydown", (e) => {
        if (e.code !== "Space") {
            return;
        }
        bird.jump();
    });
}


function checkCollisions() {

    // check if the bird hit the top
    if (bird.y <= 0){
        console.log("hit top!")
        return true;
    }

    // check if the bird hit the bottom
    if(bird.y >= canvas.height){
        console.log("hit bottom!")
        return true;
    }

    // TODO: check if bird hit a pipe.

    return false;
}

function die(){
    console.log(bird.x, bird.y);
    gameRunning = false;
}

initializeCanvas();

function gameLoop() {
    if(!gameRunning){
        console.log("game over!");
        return;
    }
    clearCanvas();
    drawBorder();
    applyGravity();
    moveBird();
    drawBird();

    if(checkCollisions()){
        die();
    }


    requestAnimationFrame(gameLoop);
}

gameLoop();