const board = document.querySelector(".board");
const startButton = document.querySelector(".btn-start");
const restartButton = document.querySelector(".btn-restart");
const modal = document.querySelector(".modal");
const startGameModal = document.querySelector(".start-game");
const gameOverModal = document.querySelector(".game-over");

const highScoreElement = document.querySelector("#high-score");
const scoreElement = document.querySelector("#score");
const timerElement = document.querySelector("#time");

const blockHeight = 50;
const blockWidth = 50;

let highScore = localStorage.getItem("highScore") || 0;
highScoreElement.innerText = highScore;
let score = 0;
let timer = `00-00`;

const cols = Math.floor(board.clientWidth / blockWidth);
const rows = Math.floor(board.clientHeight / blockHeight);
let intervelId = null;
let timerIntervelId = null;

let food = {
  x: Math.floor(Math.random() * rows),
  y: Math.floor(Math.random() * cols),
};

const blocks = [];
let snake = [
  {
    x: 1,
    y: 4,
  },
];
let direction = "down";

for (let row = 0; row < rows; row++) {
  for (let col = 0; col < cols; col++) {
    const block = document.createElement("div");
    block.classList.add("block");
    board.appendChild(block);
    blocks[`${row}-${col}`] = block;
  }
}

function updateSnakeOnBoard() {
  document.querySelectorAll('.fill').forEach((block) => {
    block.classList.remove("fill");
  });

  snake.forEach((segment) => {
    blocks[`${segment.x}-${segment.y}`].classList.add("fill");
  });
}

function createFood() {
  food = {
    x: Math.floor(Math.random() * rows),
    y: Math.floor(Math.random() * cols),
  };
}

function gameOver() {
  modal.style.display = "flex";
  startGameModal.style.display = "none";
  gameOverModal.style.display = "flex";
  clearInterval(intervelId);
  clearInterval(timerIntervelId);
  return;
}

function render() {
  let head = null;

  blocks[`${food.x}-${food.y}`].classList.add("food");

  if (direction === "left") {
    head = { x: snake[0].x, y: snake[0].y - 1 };
  } else if (direction === "right") {
    head = { x: snake[0].x, y: snake[0].y + 1 };
  } else if (direction === "down") {
    head = { x: snake[0].x + 1, y: snake[0].y };
  } else if (direction === "up") {
    head = { x: snake[0].x - 1, y: snake[0].y };
  }

  const wallCollision = head.x < 0 || head.x >= rows || head.y < 0 || head.y >= cols;

  //wall collision logic
  if (wallCollision) {
    gameOver();
    return;
  }

  //food consume logic
  if (head.x == food.x && head.y == food.y) {
    blocks[`${food.x}-${food.y}`].classList.remove("food");
    createFood();
    blocks[`${food.x}-${food.y}`].classList.add("food");

    snake.unshift(head);

    score += 10;
    scoreElement.innerText = score;

    if (score > highScore) {
      highScore = score;
      localStorage.setItem("highScore", highScore);
    }

    updateSnakeOnBoard();
    return;
  }
  snake.unshift(head);
  snake.pop();

  updateSnakeOnBoard();

  
}

function startTimer() {
  timerIntervelId = setInterval(() => {
    let [min, sec] = timer.split("-").map(Number);

    if (sec == 59) {
      min++;
      sec = 0;
    } else {
      sec++;
    }

    timer = `${min}-${sec}`;
    timerElement.innerText = timer;
  }, 1000);
}

startButton.addEventListener("click", () => {
  modal.style.display = "none";
  intervelId = setInterval(() => {
    render();
  }, 400);

  startTimer();
});

restartButton.addEventListener("click", restartGame);

//restart logic
function restartGame() {
  clearInterval(intervelId);
  clearInterval(timerIntervelId);

  blocks[`${food.x}-${food.y}`].classList.remove("food");
  
  document.querySelectorAll(".fill").forEach((block) => {
    block.classList.remove("fill");
  });

  modal.style.display = "none";
  snake = [
    {
      x: 1,
      y: 4,
    },
  ];

  createFood();

  direction = "down";
  score = 0;
  scoreElement.innerText = score;
  timer = `00-00`;
  timerElement.innerText = timer;
  highScoreElement.innerText = highScore;

  intervelId = setInterval(() => {
    render();
  }, 400);

  startTimer();
}

addEventListener("keydown", (e) => {
  console.log(e.key);
  if (e.key === "ArrowLeft") {
    direction = "left";
  } else if (e.key === "ArrowRight") {
    direction = "right";
  } else if (e.key === "ArrowDown") {
    direction = "down";
  } else if (e.key === "ArrowUp") {
    direction = "up";
  }
});
