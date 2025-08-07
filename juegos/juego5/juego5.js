const questions = [
    {
      question: "¿Cuál es el planeta más grande del sistema solar?",
      options: ["Tierra", "Marte", "Júpiter", "Venus"],
      correct: 2
    },
    {
      question: "¿Quién escribió 'Cien años de soledad'?",
      options: ["Mario Vargas Llosa", "Gabriel García Márquez", "Pablo Neruda", "Isabel Allende"],
      correct: 1
    },
    {
      question: "¿Cuánto es 12 x 8?",
      options: ["96", "86", "102", "88"],
      correct: 0
    },
    {
      question: "¿Qué órgano bombea la sangre en el cuerpo humano?",
      options: ["Pulmón", "Hígado", "Cerebro", "Corazón"],
      correct: 3
    },
    {
      question: "¿Cuál es la capital de Japón?",
      options: ["Seúl", "Beijing", "Tokio", "Bangkok"],
      correct: 2
    }
  ];
  
  let currentQuestion = 0;
  let score = 0;
  let canAnswer = true;
  
  const questionText = document.getElementById("question-text");
  const optionsContainer = document.getElementById("options-container");
  const progressText = document.getElementById("progress");
  const restartBtn = document.getElementById("restart-btn");
  
  function showToast(message) {
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.textContent = message;
    document.getElementById("toast-container").appendChild(toast);
    setTimeout(() => toast.remove(), 3000);
  }
  
  function loadQuestion() {
    const q = questions[currentQuestion];
    questionText.textContent = q.question;
    optionsContainer.innerHTML = "";
    progressText.textContent = `Pregunta ${currentQuestion + 1} de ${questions.length}`;
    canAnswer = true;
  
    q.options.forEach((option, index) => {
      const btn = document.createElement("div");
      btn.classList.add("option");
      btn.textContent = option;
  
      btn.addEventListener("click", () => {
        if (!canAnswer) return;
        canAnswer = false;
  
        // Mostrar colores correctos/incorrectos
        const allOptions = document.querySelectorAll(".option");
        allOptions.forEach((btnOpt, idx) => {
          if (idx === q.correct) btnOpt.classList.add("correct");
          else if (idx === index) btnOpt.classList.add("incorrect");
        });
  
        // Mostrar toast
        if (index === q.correct) {
          score++;
          showToast("✅ ¡Correcto!");
        } else {
          showToast("❌ Incorrecto");
        }
  
        // Siguiente pregunta
        setTimeout(() => {
          currentQuestion++;
          if (currentQuestion < questions.length) {
            loadQuestion();
          } else {
            endGame();
          }
        }, 1200);
      });
  
      optionsContainer.appendChild(btn);
    });
  }
  
  function endGame() {
    questionText.textContent = `🎉 ¡Juego terminado! Tu puntaje fue ${score} de ${questions.length}`;
    optionsContainer.innerHTML = "";
    progressText.textContent = "";
    restartBtn.style.display = "inline-block";
    showToast("🎊 Trivia completada");
  }
  
  function resetGame() {
    currentQuestion = 0;
    score = 0;
    restartBtn.style.display = "none";
    loadQuestion();
  }
  
  restartBtn.addEventListener("click", resetGame);
  
  // Iniciar juego
  loadQuestion();
  