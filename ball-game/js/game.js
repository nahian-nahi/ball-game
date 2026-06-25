// =============================================
//  BALL BOUNCE GAME - game.js
//  All the game logic lives here.
//  Read the comments to understand each part!
// =============================================


// ------ GET REFERENCES TO HTML ELEMENTS ------

const canvas      = document.getElementById('game-canvas');
const ctx         = canvas.getContext('2d');  // ctx = the drawing tool
const scoreDisplay = document.getElementById('score-display');
const welcomeScreen = document.getElementById('welcome-screen');
const gameScreen    = document.getElementById('game-screen');


// ------ GAME SETTINGS (easy to change!) ------

const BALL_SIZE     = 12;   // radius of the ball in pixels
const PADDLE_HEIGHT = 16;   // how tall the paddle is
const BALL_SPEED    = 4;    // starting speed of the ball
const MAX_LIVES     = 3;    // number of lives before game over


// ------ GAME STATE VARIABLES ------
// These variables store what's happening in the game right now

let score  = 0;
let lives  = MAX_LIVES;
let gameRunning = false;

// Ball position and velocity (speed in x and y direction)
let ball = { x: 0, y: 0, vx: BALL_SPEED, vy: BALL_SPEED };

// Paddle position and size
let paddle = { x: 0, y: 0, width: 100, height: PADDLE_HEIGHT };

// This stores the animation loop ID (used to stop the loop)
let animationId;


// =============================================
//  startGame() — called when "Get Started" clicked
// =============================================

function startGame() {

  // 1. Hide welcome screen, show game screen
  welcomeScreen.classList.add('hidden');
  gameScreen.classList.remove('hidden');

  // 2. Set canvas size (fits the screen)
  resizeCanvas();

  // 3. Reset everything to starting values
  resetGame();

  // 4. Start listening for mouse and touch movement
  canvas.addEventListener('mousemove', movePaddleMouse);
  canvas.addEventListener('touchmove', movePaddleTouch, { passive: false });

  // 5. Kick off the game loop
  gameRunning = true;
  gameLoop();
}


// =============================================
//  resizeCanvas() — makes canvas fill the space
// =============================================

function resizeCanvas() {
  // Canvas takes full width up to 600px, height = 75% of viewport
  canvas.width  = Math.min(600, window.innerWidth - 40);
  canvas.height = Math.floor(window.innerHeight * 0.72);
}


// =============================================
//  resetGame() — resets score, lives, positions
// =============================================

function resetGame() {
  score  = 0;
  lives  = MAX_LIVES;

  // Place ball in the center-top area
  ball.x  = canvas.width  / 2;
  ball.y  = canvas.height / 4;
  ball.vx = BALL_SPEED * (Math.random() > 0.5 ? 1 : -1);
  ball.vy = BALL_SPEED;

  // Place paddle centered at the bottom
  paddle.x = canvas.width  / 2 - paddle.width / 2;
  paddle.y = canvas.height - paddle.height - 12;

  // Update the heart icons and score
  updateHUD();
}


// =============================================
//  gameLoop() — runs ~60 times per second
//  This is the heart of the game!
// =============================================

function gameLoop() {
  if (!gameRunning) return;

  // Step 1: Clear the canvas (erase last frame)
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Step 2: Draw the background
  drawBackground();

  // Step 3: Move the ball
  moveBall();

  // Step 4: Check for collisions (walls, paddle, falling off)
  checkCollisions();

  // Step 5: Draw everything
  drawBall();
  drawPaddle();

  // Step 6: Ask the browser to call gameLoop again next frame
  animationId = requestAnimationFrame(gameLoop);
}


// =============================================
//  drawBackground() — draws the dark game area
// =============================================

function drawBackground() {
  ctx.fillStyle = '#070720';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Draw a subtle grid pattern for a cool look
  ctx.strokeStyle = 'rgba(124, 58, 237, 0.06)';
  ctx.lineWidth = 1;

  // Vertical lines
  for (let x = 0; x < canvas.width; x += 40) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, canvas.height);
    ctx.stroke();
  }

  // Horizontal lines
  for (let y = 0; y < canvas.height; y += 40) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(canvas.width, y);
    ctx.stroke();
  }
}


// =============================================
//  moveBall() — updates ball position each frame
// =============================================

function moveBall() {
  ball.x += ball.vx;
  ball.y += ball.vy;
}


// =============================================
//  checkCollisions() — bounces ball off walls,
//  checks if it hit the paddle, or fell off
// =============================================

function checkCollisions() {

  // --- Bounce off LEFT wall ---
  if (ball.x - BALL_SIZE <= 0) {
    ball.vx = Math.abs(ball.vx); // always move right
    ball.x  = BALL_SIZE;
  }

  // --- Bounce off RIGHT wall ---
  if (ball.x + BALL_SIZE >= canvas.width) {
    ball.vx = -Math.abs(ball.vx); // always move left
    ball.x  = canvas.width - BALL_SIZE;
  }

  // --- Bounce off TOP wall ---
  if (ball.y - BALL_SIZE <= 0) {
    ball.vy = Math.abs(ball.vy); // always move down
    ball.y  = BALL_SIZE;
  }

  // --- Check if ball hit the PADDLE ---
  const hitX = ball.x >= paddle.x && ball.x <= paddle.x + paddle.width;
  const hitY = ball.y + BALL_SIZE >= paddle.y && ball.y + BALL_SIZE <= paddle.y + paddle.height + 4;

  if (hitX && hitY) {
    // Ball bounces up
    ball.vy = -Math.abs(ball.vy);
    ball.y  = paddle.y - BALL_SIZE;

    // Add a little side spin based on where it hit the paddle
    const hitPos  = (ball.x - paddle.x) / paddle.width; // 0=left, 1=right
    const angle   = (hitPos - 0.5) * 2;                 // -1 to +1
    ball.vx += angle * 1.5;

    // Cap the horizontal speed so it doesn't fly sideways forever
    ball.vx = Math.max(-8, Math.min(8, ball.vx));

    // Increase score!
    score++;

    // Every 5 points, speed up a little
    if (score % 5 === 0) {
      ball.vy *= 1.08;
      ball.vx *= 1.04;
    }

    updateHUD();
  }

  // --- Ball fell off the BOTTOM ---
  if (ball.y - BALL_SIZE > canvas.height) {
    loseLife();
  }
}


// =============================================
//  loseLife() — called when ball falls off
// =============================================

function loseLife() {
  lives--;
  updateHUD();

  if (lives <= 0) {
    // No lives left → game over
    showGameOver();
  } else {
    // Reset ball position and continue
    ball.x  = canvas.width  / 2;
    ball.y  = canvas.height / 4;
    ball.vx = BALL_SPEED * (Math.random() > 0.5 ? 1 : -1);
    ball.vy = BALL_SPEED;
  }
}


// =============================================
//  updateHUD() — refreshes score and hearts
// =============================================

function updateHUD() {
  // Update score number
  scoreDisplay.textContent = score;

  // Update heart icons (turn grey when lost)
  for (let i = 1; i <= MAX_LIVES; i++) {
    const heart = document.getElementById('heart-' + i);
    if (i <= lives) {
      heart.classList.remove('lost');  // red = alive
    } else {
      heart.classList.add('lost');     // grey = lost
    }
  }
}


// =============================================
//  drawBall() — draws the glowing purple ball
// =============================================

function drawBall() {
  // Outer glow effect (a soft circle underneath)
  ctx.beginPath();
  ctx.arc(ball.x, ball.y, BALL_SIZE + 6, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(167, 139, 250, 0.15)';
  ctx.fill();

  // The actual ball — gradient from light to dark purple
  const gradient = ctx.createRadialGradient(
    ball.x - 3, ball.y - 3, 1,  // light spot (top-left)
    ball.x,     ball.y,     BALL_SIZE
  );
  gradient.addColorStop(0, '#ddd6fe'); // light lavender center
  gradient.addColorStop(1, '#4c1d95'); // dark purple edge

  ctx.beginPath();
  ctx.arc(ball.x, ball.y, BALL_SIZE, 0, Math.PI * 2);
  ctx.fillStyle = gradient;
  ctx.fill();

  // Thin purple border
  ctx.strokeStyle = '#a78bfa';
  ctx.lineWidth   = 1.5;
  ctx.stroke();
}


// =============================================
//  drawPaddle() — draws the glowing paddle
// =============================================

function drawPaddle() {
  // Glow under the paddle
  ctx.beginPath();
  ctx.roundRect(paddle.x - 4, paddle.y - 2, paddle.width + 8, paddle.height + 4, 10);
  ctx.fillStyle = 'rgba(99, 102, 241, 0.2)';
  ctx.fill();

  // Paddle body — gradient from blue to purple
  const gradient = ctx.createLinearGradient(paddle.x, paddle.y, paddle.x + paddle.width, paddle.y);
  gradient.addColorStop(0, '#1e3a8a'); // dark blue
  gradient.addColorStop(1, '#4f1d96'); // dark purple

  ctx.beginPath();
  ctx.roundRect(paddle.x, paddle.y, paddle.width, paddle.height, 8);
  ctx.fillStyle = gradient;
  ctx.fill();

  // Bright border
  ctx.strokeStyle = '#818cf8';
  ctx.lineWidth   = 1.5;
  ctx.stroke();
}


// =============================================
//  showGameOver() — shows the Game Over overlay
// =============================================

function showGameOver() {
  gameRunning = false;
  cancelAnimationFrame(animationId);

  // Dark overlay
  ctx.fillStyle = 'rgba(0, 0, 0, 0.75)';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // "Game Over" title
  ctx.fillStyle    = '#c084fc';
  ctx.font         = 'bold 42px Segoe UI, Arial, sans-serif';
  ctx.textAlign    = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('Game Over!', canvas.width / 2, canvas.height / 2 - 50);

  // Final score
  ctx.fillStyle = '#e2e8f0';
  ctx.font      = '22px Segoe UI, Arial, sans-serif';
  ctx.fillText('Final Score: ' + score, canvas.width / 2, canvas.height / 2 + 0);

  // Restart message
  ctx.fillStyle = '#818cf8';
  ctx.font      = '16px Segoe UI, Arial, sans-serif';
  ctx.fillText('Click or tap to play again', canvas.width / 2, canvas.height / 2 + 50);

  // Listen for click or tap to restart
  canvas.addEventListener('click',     restartGame, { once: true });
  canvas.addEventListener('touchstart', restartGame, { once: true });
}


// =============================================
//  restartGame() — resets and starts again
// =============================================

function restartGame() {
  gameRunning = true;
  resetGame();
  gameLoop();
}


// =============================================
//  PADDLE MOVEMENT
//  Mouse and touch controls
// =============================================

function movePaddleMouse(event) {
  // getBoundingClientRect gives us the canvas position on screen
  const rect      = canvas.getBoundingClientRect();
  const scaleX    = canvas.width / rect.width; // in case canvas is scaled
  const mouseX    = (event.clientX - rect.left) * scaleX;

  // Center paddle on the mouse
  paddle.x = mouseX - paddle.width / 2;

  // Don't let paddle go off screen
  paddle.x = Math.max(0, Math.min(canvas.width - paddle.width, paddle.x));
}

function movePaddleTouch(event) {
  event.preventDefault(); // Stop page from scrolling while playing
  const rect   = canvas.getBoundingClientRect();
  const scaleX = canvas.width / rect.width;
  const touchX = (event.touches[0].clientX - rect.left) * scaleX;

  paddle.x = touchX - paddle.width / 2;
  paddle.x = Math.max(0, Math.min(canvas.width - paddle.width, paddle.x));
}


// =============================================
//  WINDOW RESIZE
//  Adjusts canvas when browser is resized
// =============================================

window.addEventListener('resize', () => {
  if (gameRunning) {
    resizeCanvas();
    // Re-clamp paddle position so it stays on screen
    paddle.y = canvas.height - paddle.height - 12;
    paddle.x = Math.min(paddle.x, canvas.width - paddle.width);
  }
});
