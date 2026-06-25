# 🎮 Ball Bounce Game

A simple browser-based ball bounce game built with HTML, CSS, and JavaScript.

## 📁 Project Structure

```
ball-game/
├── index.html       ← The main page (welcome + game screens)
├── css/
│   └── style.css    ← All the colours and layout
├── js/
│   └── game.js      ← All the game logic
└── README.md        ← This file
```

## 🚀 How to Run It Locally

### Option 1: Simple (just open the file)
1. Open the `ball-game` folder in VS Code
2. Right-click on `index.html`
3. Select **"Open with Live Server"** (install the Live Server extension first — see below)

### Option 2: Without Live Server
1. Just double-click `index.html` — it will open in your browser

---

## 🛠️ VS Code Setup (First Time Only)

1. Install **VS Code**: https://code.visualstudio.com/
2. Open VS Code → click **Extensions** icon on the left sidebar
3. Search for **"Live Server"** by Ritwick Dey → click Install
4. Now you can right-click any HTML file and choose "Open with Live Server"

---

## 🎮 How to Play

- Move your **mouse** (or finger on mobile) to control the paddle at the bottom
- The ball bounces around — catch it with the paddle!
- Each catch = **+1 point**
- Every 5 points the ball **speeds up**
- Miss 3 times = **Game Over**
- Click/tap to restart after game over

---

## 🧩 Files Explained (Beginner Guide)

### `index.html`
- The structure of the page
- Has two sections: `#welcome-screen` and `#game-screen`
- The game screen has a `<canvas>` — think of this as a blank drawing board

### `css/style.css`
- Controls how everything looks
- Sets the dark blue/purple theme
- `.hidden` class is used to show/hide the welcome and game screens

### `js/game.js`
- This is where all the action happens
- `startGame()` — called when you press "Get Started"
- `gameLoop()` — runs 60 times per second, redraws everything
- `moveBall()` — moves the ball each frame
- `checkCollisions()` — checks if ball hit walls, paddle, or fell off
- `drawBall()` / `drawPaddle()` — draws the shapes on the canvas

---

## 🐙 How to Put It on GitHub

1. Create a free account at https://github.com
2. Click **"New repository"**, give it a name like `ball-game`
3. Open a terminal in VS Code (`Ctrl + backtick`)
4. Run these commands one by one:

```bash
git init
git add .
git commit -m "My ball bounce game"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/ball-game.git
git push -u origin main
```

5. Replace `YOUR_USERNAME` with your actual GitHub username

### 🌐 Make it live (GitHub Pages)
1. Go to your repo on GitHub
2. Click **Settings** → **Pages**
3. Under "Source", choose **main branch** → click Save
4. Your game will be live at: `https://YOUR_USERNAME.github.io/ball-game`

---

## ✏️ Easy Things to Customize

Open `js/game.js` and find the settings at the top:

```js
const BALL_SIZE     = 12;   // make ball bigger or smaller
const PADDLE_HEIGHT = 16;   // change paddle thickness
const BALL_SPEED    = 4;    // change starting speed
const MAX_LIVES     = 3;    // change number of lives
```

Open `css/style.css` to change colors:
- `#c084fc` = purple (used for title, score)
- `#f472b6` = pink (hearts)
- `#070720` = dark background

---

## 🙋 Common Issues

**The game doesn't start?**
- Make sure all 3 files are in the right folders
- Open browser console (F12) to see any errors

**The ball goes too fast?**
- Lower `BALL_SPEED` in `game.js` from `4` to `2` or `3`

**Paddle too small?**
- Change `paddle.width: 100` (in `resetGame()`) to a bigger number like `140`
