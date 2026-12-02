const GAME_SECONDS = 15;
const scoreEl = document.getElementById('score');
const timeEl = document.getElementById('time');
const bestEl = document.getElementById('best');
const messageEl = document.getElementById('message');
const tapButton = document.getElementById('tapButton');
const startButton = document.getElementById('startButton');

let score = 0;
let playing = false;
let timerId = null;
let startTime = 0;
let best = Number(localStorage.getItem('tapRushBest') || 0);
bestEl.textContent = best;

function startGame() {
  if (timerId) clearInterval(timerId);
  score = 0;
  playing = true;
  startTime = performance.now();
  scoreEl.textContent = '0';
  timeEl.textContent = GAME_SECONDS.toFixed(1);
  messageEl.textContent = 'GO! GO! GO!';
  tapButton.disabled = false;
  startButton.textContent = 'RESTART';
  timerId = setInterval(updateTimer, 50);
}

function updateTimer() {
  const elapsed = (performance.now() - startTime) / 1000;
  const left = Math.max(0, GAME_SECONDS - elapsed);
  timeEl.textContent = left.toFixed(1);
  if (left <= 0) endGame();
}

function endGame() {
  clearInterval(timerId);
  timerId = null;
  playing = false;
  tapButton.disabled = true;
  timeEl.textContent = '0.0';
  startButton.textContent = 'PLAY AGAIN';
  if (score > best) {
    best = score;
    bestEl.textContent = best;
    localStorage.setItem('tapRushBest', String(best));
    messageEl.textContent = `NEW HIGH SCORE! ${score} taps!`;
  } else {
    messageEl.textContent = `Time's up! You scored ${score} taps.`;
  }
}

function registerTap(event) {
  if (!playing) return;
  if (event) event.preventDefault();
  score += 1;
  scoreEl.textContent = score;
}

startButton.addEventListener('click', startGame);
tapButton.addEventListener('pointerdown', registerTap);
