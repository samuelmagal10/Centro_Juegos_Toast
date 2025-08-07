const startBtn = document.getElementById("start-btn");
const gameArea = document.getElementById("game-area");
const scoreText = document.getElementById("score");

let score = 0;
let spawnTimeout;
let reactionLimit = 2000; // tiempo máximo para reaccionar (ms)

function showToast(message) {
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.innerText = message;
  document.getElementById("toast-container").appendChild(toast);
  setTimeout(() => toast.remove(), 3000);
}

function startGame() {
  score = 0;
  scoreText.textContent = "Puntaje: 0";
  showToast("🎮 ¡El juego ha comenzado!");
  spawnCircle();
}

function spawnCircle() {
  const circle = document.createElement("div");
  circle.className = "circle";

  const areaRect = gameArea.getBoundingClientRect();
  const x = Math.random() * (areaRect.width - 60);
  const y = Math.random() * (areaRect.height - 60);

  circle.style.left = `${x}px`;
  circle.style.top = `${y}px`;

  gameArea.innerHTML = ""; // limpia área anterior
  gameArea.appendChild(circle);

  const spawnTime = Date.now();

  circle.addEventListener("click", () => {
    const reactionTime = Date.now() - spawnTime;
    showToast(`⏱️ ¡Bien! ${reactionTime} ms`);
    score++;
    scoreText.textContent = `Puntaje: ${score}`;
    clearTimeout(spawnTimeout);
    setTimeout(spawnCircle, 1000 - Math.min(score * 50, 800)); // aumenta velocidad
  });

  spawnTimeout = setTimeout(() => {
    showToast("❌ ¡Muy lento!");
    gameArea.innerHTML = "";
    scoreText.textContent = `Puntaje final: ${score}`;
  }, reactionLimit);
}

startBtn.addEventListener("click", startGame);
