// Navegación al juego
function goToGame(url) {
    // Puedes agregar sonido aquí si quieres
    window.location.href = url;
  }
  
  // Modo oscuro
  const toggleBtn = document.getElementById('toggle-theme');
  toggleBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
  });
  
  document.addEventListener("DOMContentLoaded", () => {
    for (let i = 1; i <= 6; i++) {
      const score = localStorage.getItem(`score-juego${i}`) || 0;
      const span = document.getElementById(`score-juego${i}`);
      if (span) {
        span.textContent = score;
      }
    }
  });
  