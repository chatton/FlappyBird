const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

const BIRD_X_POS = 50;
const BIRD_SIZE = 50;

const MAX_VELOCITY = 30;
const MIN_VELOCITY = -30;

const PIPE_WIDTH = 75;
const PIPE_HEIGHT = 200; // TODO: make this dynamic

const PIPE_MOVE_SPEED = 5;

let highestScore = 0;
let gameRunning = true;

const bird = {
    x: 0,
    y: (canvas.height / 2) - (BIRD_SIZE/2),
    size: BIRD_SIZE,
    velocity: 5,
    color: "red",

    jump() {
        this.velocity -= 30;
        if(this.velocity < MIN_VELOCITY){
            this.velocity = MIN_VELOCITY;
        }
    },

    reset() {
        this.y = (canvas.height / 2) - (BIRD_SIZE/2);
        this.velocity = 5;
    }
}



const pipes = [
    {
        x: 500,
        y: 0,
        width: PIPE_WIDTH,
        height: PIPE_HEIGHT,
        color: "green",
    },
    {
        x: 500,
        y: canvas.height - PIPE_HEIGHT,
        width: PIPE_WIDTH,
        height: PIPE_HEIGHT,
        color: "green",
    }
];


function spawnPipes(pipes) {




    let diff = Math.random() * (100 - 50) + 50;

    let finalAHeight = PIPE_HEIGHT - diff;
    let finalBHeight = PIPE_HEIGHT + diff;

    const flip = Math.random() < 0.5;

    if(flip){
        let tmp = finalAHeight;
        finalAHeight = finalBHeight;
        finalBHeight = tmp;
    }


    pipes.push(
        {
            x: 500,
            y: 0,
            width: PIPE_WIDTH,
            height: finalAHeight,
            color: "green",
        },
        {
            x: 500,
            y: canvas.height - finalBHeight,
            width: PIPE_WIDTH,
            height: finalBHeight,
            color: "green",
        }
    );
}

function movePipes(pipes) {
    for(let pipe of pipes){
        pipe.x -= PIPE_MOVE_SPEED;
    }
}

function drawPipes(pipes){
    for(let pipe of pipes){
        ctx.fillStyle = pipe.color;
        ctx.fillRect(pipe.x, pipe.y, pipe.width, pipe.height);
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

        if (gameRunning){
            bird.jump();
        } else {
            resetGame();
        }

    });
}

function resetGame(){
    gameRunning = true;
    bird.reset();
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


function drawBackground() {
    ctx.fillStyle = "#2bd7fb";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
}


const TOP_POSITION = 0;
const MID_POSITION = 1;
const BOTTOM_POSITION = 2;

function displayTextInPosition(text, pos){
    ctx.font = 'bold 30px Arial';
    ctx.fillStyle = 'black';
    ctx.textAlign = 'center';

    let x, y;
    switch (pos) {
        case TOP_POSITION:
            x = canvas.width / 2;
            y = canvas.height / 2  - 100;
            break;
        case MID_POSITION:
            x = canvas.width / 2;
            y = canvas.height / 2;
            break;
        case BOTTOM_POSITION:
            x = canvas.width / 2;
            y = canvas.height / 2  + 100;
            break;
        default:
            console.error("unknown position: " + pos);
    }

    ctx.fillText(text, x, y);
}

let last = performance.now();
let acc = 0;
const pipeSpawnTimer = 2000;


function gameLoop() {
    clearCanvas();
    drawBackground();
    drawBorder();

    if(!gameRunning){
        displayTextInPosition("High Score is: " + highestScore, TOP_POSITION);
        displayTextInPosition("Game Over!", MID_POSITION);
        displayTextInPosition("Press Space to retry", BOTTOM_POSITION);

        requestAnimationFrame(gameLoop);
        return;
    }

    applyGravity();

    let now = performance.now();
    acc += now - last;
    last = now;
    if(acc >= pipeSpawnTimer){
        spawnPipes(pipes);
        acc -= pipeSpawnTimer;
    }

    movePipes(pipes);
    drawPipes(pipes);

    moveBird();
    drawBird();

    if(checkCollisions()){
        die();
    }


    // TODO: pipes graphics
    // TODO: pipes collisions
    // TODO: high score HUD
    // TODO: sprite for player
    // TODO: add delay / countdown for physics to kick in.

    requestAnimationFrame(gameLoop);
}

initializeCanvas();
gameLoop();