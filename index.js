let inputDir = { x: 0, y: 0 };
const foodSound = new Audio("food.mp3");
const gameOverSound = new Audio("gameover.mp3");
const musicSound = new Audio("moveSound.mp3");
const gamemusic = new Audio("gamemusic.mp3");
let lastPaintTime = 0;
let speed = 10;
let snakeArr = [{ x: 13, y: 15 }];
food = { x: 13, y: 7 };

// Game Functions
// Game loop
function main(ctime) {
  window.requestAnimationFrame(main);
  if ((ctime - lastPaintTime) / 1000 < 1 / speed) {
    return;
  }
  lastPaintTime = ctime;
  gameEngine();
}

function isCollide(snake) {
  // if you collide with yourself
  for (let i = 1; i < snakeArr.length; i++) {
    if (snake[i].x == snake[0].x && snake[i].y == snake[0].y) {
      return true;
    }
  }
  // if snake collide with side wall then
  if (
    snake[0].x >= 18 || // Right wall
    snake[0].x <= 0 || // Left wall
    snake[0].y >= 18 || // Bottom wall
    snake[0].y <= 0 // Top wall
  ) {
    return true;
  }

  return false;
}

function gameEngine() {
  // collide ke baad game restart karne ka logic
  gamemusic.play();

  if (isCollide(snakeArr)) {
    gameOverSound.play();
    musicSound.pause();
    inputDir = { x: 0, y: 0 };
    snakeArr = [{ x: 13, y: 15 }];
    musicSound.play();
    alert("Game over!, press any key to start");
  }

  // if you eat a food sanke size increment and regenrating the food again

  if (snakeArr[0].x === food.x && snakeArr[0].y === food.y) {
    foodSound.play();
    snakeArr.unshift({
      x: snakeArr[0].x + inputDir.x,
      y: snakeArr[0].y + inputDir.y,
    });
    let a = 2;
    let b = 16;
    food = {
      x: Math.round(a + (b - a) * Math.random()),
      y: Math.round(a + (b - a) * Math.random()),
    };
  }

  // snake motion logic
  for (let i = snakeArr.length - 2; i >= 0; i--) {
    snakeArr[i + 1] = { ...snakeArr[i] };
  }
  snakeArr[0].x = snakeArr[0].x + inputDir.x;
  snakeArr[0].y = snakeArr[0].y + inputDir.y;

  // displaying the snake on the board
  board.innerHTML = "";
  snakeArr.forEach((e, index) => {
    snakeElement = document.createElement("div");
    //   snakeElement kaha se start honga
    snakeElement.style.gridRowStart = e.y;
    snakeElement.style.gridColumnStart = e.x;

    if (index === 0) {
      snakeElement.classList.add("head");
      // Apply rounded corners based on direction
      if (inputDir.x === 1) {
        // Moving Right
        snakeElement.style.borderTopRightRadius = "50%";
        snakeElement.style.borderBottomRightRadius = "50%";
      } else if (inputDir.x === -1) {
        // Moving Left
        snakeElement.style.borderTopLeftRadius = "50%";
        snakeElement.style.borderBottomLeftRadius = "50%";
      } else if (inputDir.y === -1) {
        // Moving Up
        snakeElement.style.borderTopLeftRadius = "50%";
        snakeElement.style.borderTopRightRadius = "50%";
      } else if (inputDir.y === 1) {
        // Moving Down
        snakeElement.style.borderBottomLeftRadius = "50%";
        snakeElement.style.borderBottomRightRadius = "50%";
      }
    } else {
      snakeElement.classList.add("snake");
    }
    board.appendChild(snakeElement);
  });

  //  display the food
  foodElement = document.createElement("Div");
  foodElement.style.gridRowStart = food.y;
  foodElement.style.gridColumnStart = food.x;
  foodElement.classList.add("food");
  board.appendChild(foodElement);
}

// main logic start here for moving command
window.requestAnimationFrame(main);
window.addEventListener("keydown", (e) => {
  const snakeHead = document.querySelector(".head");
  console.log(snakeHead);

  switch (e.key) {
    case "ArrowUp":
      inputDir.x = 0;
      inputDir.y = -1;
      break;
    case "ArrowDown":
      inputDir.x = 0;
      inputDir.y = 1;
      break;
    case "ArrowLeft":
      inputDir.x = -1;
      inputDir.y = 0;
      break;
    case "ArrowRight":
      inputDir.x = 1;
      inputDir.y = 0;
      break;
    default:
      break;
  }
});
