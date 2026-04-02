const board = document.querySelector('.board');
const startBtn = document.querySelector('.start-btn');
const modal = document.querySelector('.modal');
const startGameModal = document.querySelector('.start-game');
const gameOverModal = document.querySelector('.game-over');
const restartBtn = document.querySelector('.restart-btn');

const highScoreElement = document.querySelector('#high-score');
const scoreElement = document.querySelector('#score');
const timeElement = document.querySelector('#time');



const blockHeight = 30;
const blockWidth = 30;

let highScore = localStorage.getItem("highScore") || 0;
highScoreElement.innerText = highScore;
let score = 0;
let time = '00:00';

const cols = Math.floor(board.clientWidth / blockWidth);
const rows = Math.floor(board.clientHeight / blockHeight);

let intervalId = null;
let timerIntervalId = null;

let food = {x:Math.floor(Math.random() * rows), y:Math.floor(Math.random() * cols)}

const blocks = [];
let snake = [
    {
    x:1 , y:3
}]

let direction = 'down'


for(let row = 0;row<rows;row++){
    for(let col = 0; col<cols;col++){
    const block = document.createElement('div');
    block.classList.add("block");
    board.appendChild(block);
    // block.innerText = `${row},${col}`;
    blocks[`${row},${col}`] = block;

    }
}

function render(){
    let head = null;

    blocks[`${food.x},${food.y}`].classList.add("food");

    // direction logic
    if(direction === "left"){
        head = {x: snake[0].x, y: snake[0].y - 1};
    }
    else if(direction === "right"){
        head = {x: snake[0].x, y: snake[0].y + 1};
    }
    else if(direction === "up"){
        head = {x: snake[0].x - 1, y: snake[0].y};
    }
    else if(direction === "down"){
        head = {x: snake[0].x + 1, y: snake[0].y};
    }

    // WALL COLLISION
    if(head.x < 0 || head.x >= rows || head.y < 0 || head.y >= cols){
        gameOver();
        return;
    }

    // ✅SELF COLLISION
    for(let i = 0; i < snake.length; i++){
        if(head.x === snake[i].x && head.y === snake[i].y){
            gameOver();
            return;
        }
    }

    // remove old snake
    snake.forEach(segment =>{
        blocks[`${segment.x},${segment.y}`].classList.remove("fill");
    });

    //  FOOD LOGIC
    if(head.x === food.x && head.y === food.y){
        blocks[`${food.x},${food.y}`].classList.remove("food");

        food = {
            x: Math.floor(Math.random() * rows),
            y: Math.floor(Math.random() * cols)
        };

        snake.unshift(head); // grow

        score += 10;
        scoreElement.innerText = score;

        if(score > highScore){
            highScore = score;
            localStorage.setItem("highScore", highScore.toString());
        }

    } else {
        // normal move
        snake.unshift(head);
        snake.pop();
    }

    // redraw snake
    snake.forEach(segment =>{
        blocks[`${segment.x},${segment.y}`].classList.add("fill");
    });
}

addEventListener('keydown', (event) => {
    if (event.key === "ArrowLeft" && direction !== "right") {
        direction = "left";
    }
    else if (event.key === "ArrowRight" && direction !== "left") {
        direction = "right";
    }
    else if (event.key === "ArrowUp" && direction !== "down") {
        direction = "up";
    }
    else if (event.key === "ArrowDown" && direction !== "up") {
        direction = "down";
    }
});
startBtn.addEventListener('click', () => {
    intervalId = setInterval(() => {
        render()
    }, 300);
    document.querySelector('.modal').style.display = "none"
    timerIntervalId = setInterval(() => {
        let [minutes, seconds] = time.split(":").map(Number);
        seconds += 1;
        if (seconds === 60) {
          seconds = 0;
          minutes += 1;
        }
        time = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
        timeElement.innerText = time;
        }, 1000);
})

restartBtn.addEventListener('click',restartGame)

function restartGame(){
    snake.forEach(segment =>{
        blocks[`${segment.x},${segment.y}`].classList.remove("fill")
    })

    blocks[`${food.x},${food.y}`].classList.remove("food")

    score = 0;
    scoreElement.innerText = score;
    time = '00:00';
    timeElement.innerText = time;
    highScoreElement.innerText = highScore;

    modal.style.display = "none"
    snake = [ { x:1 , y:3}]
    direction = "down"
    food = {x:Math.floor(Math.random() * rows), y:Math.floor(Math.random() * cols)}
    intervalId = setInterval(() => {
        render()
    }, 300);

}

function gameOver(){
    clearInterval(intervalId);

    modal.style.display = "flex";
    startGameModal.style.display = "none";
    gameOverModal.style.display = "flex";
}






