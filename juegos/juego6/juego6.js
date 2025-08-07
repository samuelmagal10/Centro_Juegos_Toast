const eventList = document.getElementById("event-list");
const inputText = document.getElementById("input-text");

//  Animaciones visuales
function animateBody(className) {
  document.body.classList.add(className);
  setTimeout(() => document.body.classList.remove(className), 300);
}

//  Mostrar evento
function logEvent(message) {
  const li = document.createElement("li");
  const now = new Date().toLocaleTimeString();
  li.textContent = `[${now}] ${message}`;
  eventList.prepend(li);
  if (eventList.children.length > 20) {
    eventList.removeChild(eventList.lastChild);
  }
}

//  Teclado
document.addEventListener("keydown", (e) => {
  logEvent(`Tecla: "${e.key}" (código: ${e.code})`);

  // Animación glow
  document.body.classList.add("glow-key");
  setTimeout(() => document.body.classList.remove("glow-key"), 300);

  // Tema oscuro con tecla T
  if (e.key.toLowerCase() === 't') {
    document.body.classList.toggle("dark-mode");
    logEvent("🌗 Tema cambiado por tecla 'T'");
  }
});

// Escritura detallada
inputText.addEventListener("input", (e) => {
  const valor = e.target.value;
  const ultimaLetra = valor.charAt(valor.length - 1) || "[borrado]";
  logEvent(`Escribiendo: "${ultimaLetra}" | Total: "${valor}"`);
});

// Click
document.addEventListener("click", (e) => {
  logEvent(`Click en X:${e.clientX}, Y:${e.clientY}`);
  animateBody("flash-click");
});

// Mouse move
document.addEventListener("mousemove", (e) => {
  if (Math.random() < 0.02) {
    logEvent(`Movimiento del mouse: (${e.clientX}, ${e.clientY})`);
  }
});

// Scroll
document.addEventListener("scroll", () => {
  logEvent("📜 Scroll detectado");
  animateBody("scroll-slide");

  // Tema oscuro si llega al fondo
  const scrollMax = document.documentElement.scrollHeight - window.innerHeight;
  if (window.scrollY >= scrollMax) {
    document.body.classList.toggle("dark-mode");
    logEvent("🌙 Tema cambiado al hacer scroll al fondo");
  }
});

// Doble click
document.addEventListener("dblclick", () => {
  logEvent("🖱️ Doble click detectado");
});

// Resize
window.addEventListener("resize", () => {
  logEvent(`📐 Resize: ${window.innerWidth}px x ${window.innerHeight}px`);
  animateBody("vibrate-resize");
});

// ✂️ Copiar / Pegar
inputText.addEventListener("copy", () => {
  logEvent("✂️ Copiado desde el input");
});
inputText.addEventListener("paste", () => {
  logEvent("📋 Pegado en el input");
});

// Drag & Drop visual
const draggable = document.createElement("div");
draggable.textContent = "Arrástrame";
draggable.setAttribute("draggable", true);
draggable.style.cssText = `
  width: 120px;
  height: 50px;
  background: orange;
  border-radius: 8px;
  margin: 2rem auto;
  line-height: 50px;
  font-weight: bold;
  cursor: grab;
`;
document.body.appendChild(draggable);

draggable.addEventListener("dragstart", () => {
  logEvent("🚚 Inicio de arrastre");
});
draggable.addEventListener("dragend", () => {
  logEvent("🏁 Fin de arrastre");
});
document.body.addEventListener("dragover", (e) => e.preventDefault());

