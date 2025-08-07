const clickBtn = document.getElementById("click-btn");
const startBtn = document.getElementById("start-btn");
const countText = document.getElementById("count");
const timerText = document.getElementById("timer");

let count = 0;
let timeLeft = 10;
let interval;
let gameStarted = false;

// 🧠 Toast visual
function showToast(message) {
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = message;
  document.getElementById("toast-container").appendChild(toast);
  setTimeout(() => toast.remove(), 3000);
}

// 🎮 Iniciar juego
function startGame() {
  count = 0;
  timeLeft = 10;
  gameStarted = true;

  clickBtn.style.display = "inline-block";
  countText.textContent = "Clics: 0";
  timerText.textContent = "Tiempo: 10s";
  startBtn.textContent = "Reiniciar";

  showToast("🎮 ¡Reto iniciado!");

  interval = setInterval(() => {
    timeLeft--;
    timerText.textContent = `Tiempo: ${timeLeft}s`;
    if (timeLeft <= 0) {
      endGame();
    }
  }, 1000);
}

// 🧮 Finalizar juego
function endGame() {
  clearInterval(interval);
  gameStarted = false;
  clickBtn.style.display = "none";

  let mensajeFinal = "😬 Inténtalo de nuevo";
  if (count >= 50) mensajeFinal = "🚀 ¡Eres una máquina!";
  else if (count >= 35) mensajeFinal = "💪 ¡Excelente!";
  else if (count >= 20) mensajeFinal = "👏 ¡Buen intento!";

  showToast(`${mensajeFinal} Hiciste ${count} clics.`);
}

// ➕ Clic dentro del juego
clickBtn.addEventListener("click", () => {
  if (gameStarted) {
    count++;
    countText.textContent = `Clics: ${count}`;
  }
});

// 🔁 Botón de comenzar / reiniciar
startBtn.addEventListener("click", () => {
  if (!gameStarted) {
    startGame();
  }
});

// 🌐 Contador global de clics en toda la pantalla
let clicsTotales = 0;

document.addEventListener("click", () => {
  clicsTotales++;
  // Puedes cambiar el número 3 si quieres mostrar el toast con otra frecuencia
  if (clicsTotales % 3 === 0) {
    showToast(`🖱️ Clics totales en pantalla: ${clicsTotales}`);
  }
});
