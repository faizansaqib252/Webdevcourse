const dino = document.getElementById('dino');
const obstacle = document.getElementById('obstacle');
const ground = document.getElementById('ground');
const scoreValue = document.getElementById('scoreValue');

let isJumping = false;
let score = 0;
let gameSpeed = 5; // Speed of the obstacle

// Dino jump functionality
document.addEventListener('keydown', function (event) {
  if (event.key === ' ' && !isJumping) {
    isJumping = true;
    dino.style.animation = 'jump 0.5s forwards';
    setTimeout(() => {
      isJumping = false;
      dino.style.animation = '';
    }, 500);
  }
});

// Obstacle movement
function moveObstacle() {
  const obstacleLeft = parseInt(window.getComputedStyle(obstacle).getPropertyValue('left'));
  if (obstacleLeft <= -30) {
    obstacle.style.left = '600px';
    score += 1;
    scoreValue.textContent = score;
  } else {
    obstacle.style.left = obstacleLeft - gameSpeed + 'px';
  }
  checkCollision();
  requestAnimationFrame(moveObstacle);
}

// Check for collision between dino and obstacle
function checkCollision() {
  const dinoRect = dino.getBoundingClientRect();
  const obstacleRect = obstacle.getBoundingClientRect();

  if (
    dinoRect.left < obstacleRect.right &&
    dinoRect.right > obstacleRect.left &&
    dinoRect.top < obstacleRect.bottom &&
    dinoRect.bottom > obstacleRect.top
  ) {
    alert('Game Over! Final Score: ' + score);
    resetGame();
  }
}

// Reset the game
function resetGame() {
  score = 0;
  scoreValue.textContent = score;
  obstacle.style.left = '600px';
  gameSpeed = 5;
}

// Start the game
moveObstacle();
