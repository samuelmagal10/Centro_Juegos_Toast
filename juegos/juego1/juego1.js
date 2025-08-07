const gameArea = document.getElementById('game-area');
const resultText = document.getElementById('result-text');
let startTime;
let timeoutID;

// Mostrar mensaje tipo toast
function showToast(message) {
  const toast = document.createElement('div');
  toast.classList.add('toast');
  toast.textContent = message;

  document.getElementById('toast-container').appendChild(toast);

  setTimeout(() => {
    toast.remove();
  }, 3000); // 3 segundos
}

// Iniciar juego
function startGame() {
  gameArea.style.backgroundColor = 'red';
  resultText.textContent = '';
  showToast('¡Prepárate! Espera que se ponga verde...');

  const randomTime = Math.floor(Math.random() * 3000) + 2000; // entre 2s y 5s

  timeoutID = setTimeout(() => {
    gameArea.style.backgroundColor = 'green';
    gameArea.textContent = '¡Haz clic!';
    startTime = Date.now();
    showToast('¡Ya! Haz clic ahora');
  }, randomTime);
}

// Evento de clic
gameArea.addEventListener('click', () => {
  if (gameArea.style.backgroundColor === 'green') {
    const reactionTime = Date.now() - startTime;
    resultText.textContent = `⏱️ Tiempo de reacción: ${reactionTime} ms`;
    showToast(`Reacción: ${reactionTime} ms`);

    gameArea.textContent = 'Haz clic para volver a jugar';
    gameArea.style.backgroundColor = 'blue';
  } else if (gameArea.style.backgroundColor === 'red') {
    clearTimeout(timeoutID);
    showToast('¡Muy pronto! Espera el verde');
    resultText.textContent = '❌ Click muy temprano. Intenta otra vez.';
    gameArea.textContent = 'Haz clic para intentar de nuevo';
    gameArea.style.backgroundColor = 'orange';
  } else {
    startGame(); // reiniciar
  }
});
