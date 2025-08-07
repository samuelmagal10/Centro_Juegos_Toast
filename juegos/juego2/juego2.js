const colorButtons = ["red", "blue", "green", "yellow"];
let sequence = [];
let userSequence = [];
let level = 0;
let canClick = false;

// 🎵 Opcional: sonidos
const sounds = {
  red: new Audio("https://s3.amazonaws.com/freecodecamp/simonSound1.mp3"),
  blue: new Audio("https://s3.amazonaws.com/freecodecamp/simonSound2.mp3"),
  green: new Audio("https://s3.amazonaws.com/freecodecamp/simonSound3.mp3"),
  yellow: new Audio("https://s3.amazonaws.com/freecodecamp/simonSound4.mp3")
};

const levelDisplay = document.getElementById("level");
const startBtn = document.getElementById("start-btn");

function showToast(message) {
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.innerText = message;
  document.getElementById("toast-container").appendChild(toast);
  setTimeout(() => toast.remove(), 3000);
}

function startGame() {
  sequence = [];
  userSequence = [];
  level = 0;
  nextLevel();
  showToast("🎮 ¡Nuevo juego iniciado!");
}

function nextLevel() {
  canClick = false;
  level++;
  levelDisplay.innerText = `Nivel: ${level}`;
  const nextColor = colorButtons[Math.floor(Math.random() * 4)];
  sequence.push(nextColor);
  showSequence();
}

function showSequence() {
  let i = 0;
  const interval = setInterval(() => {
    const color = sequence[i];
    flashColor(color);
    i++;
    if (i >= sequence.length) {
      clearInterval(interval);
      userSequence = [];
      canClick = true;
    }
  }, 800);
}

function flashColor(color) {
  const btn = document.getElementById(color);
  btn.classList.add("active");
  sounds[color].play();
  setTimeout(() => btn.classList.remove("active"), 400);
}

function handleUserClick(color) {
  if (!canClick) return;

  userSequence.push(color);
  flashColor(color);

  const index = userSequence.length - 1;
  if (userSequence[index] !== sequence[index]) {
    showToast("❌ ¡Perdiste!");
    levelDisplay.innerText = "Nivel: 0";
    canClick = false;
    return;
  }

  if (userSequence.length === sequence.length) {
    showToast("✅ ¡Correcto!");
    setTimeout(nextLevel, 1000);
  }
}

colorButtons.forEach(color => {
  document.getElementById(color).addEventListener("click", () => handleUserClick(color));
});

startBtn.addEventListener("click", startGame);
