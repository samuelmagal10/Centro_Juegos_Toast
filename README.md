# 🎮 Juegos con Eventos en JavaScript

Este es un proyecto interactivo que reúne **6 mini juegos** desarrollados con **HTML, CSS y JavaScript**, enfocados en el uso y manipulación de **eventos del DOM**.

---

## 📌 Objetivo

Explorar el poder de los eventos en JavaScript de manera divertida, didáctica y creativa. Cada juego está pensado para trabajar con diferentes tipos de eventos: `click`, `keydown`, `mousemove`, `scroll`, `resize`, entre otros.

---

## 🧩 Juegos disponibles

| #    | Nombre del Juego   | Descripción                                 | Eventos clave                                            |
| ---- | ------------------ | ------------------------------------------- | -------------------------------------------------------- |
| 1    | Reacción Rápida    | Haz clic cuando el círculo cambie de color  | `click`, `setTimeout`                                    |
| 2    | Simón Dice         | Repite la secuencia de colores mostrada     | `click`, `timeout`, `keypress`                           |
| 3    | Reflejos Extremos  | Haz clic en el menor tiempo posible         | `click`                                                  |
| 4    | Reto de Clics      | ¡Haz la mayor cantidad de clics en 5 seg!   | `click`, `setInterval`                                   |
| 5    | Trivia Interactiva | Responde correctamente preguntas aleatorias | `click`, `change`                                        |
| 6    | EventoManía        | Muestra todos los eventos en tiempo real    | `mousemove`, `keydown`, `scroll`, `drag`, `resize`, etc. |

---

## 🧠 Aprendizajes principales

- 📌 Uso práctico de `addEventListener`.
- 📌 Control de flujo con `setTimeout`, `setInterval`.
- 📌 Manipulación de DOM y estilos dinámicos.
- 📌 Control de eventos globales (`window`, `document`).
- 📌 Manejo de `localStorage` para guardar progreso.

---


## 📂 Estructura del proyecto

```bash
juego-personalizado/
│
├── index.html               # Página principal
├── style.css                # Estilos globales
├── script.js                # Navegación entre juegos
├── README.md                # Este archivo
├── juegos/
│   ├── juego1/
│   │   ├── juego1.html
│   │   ├── juego1.css
│   │   └── juego1.js
│   ├── juego2/
│   └── ...
```

---

## 🏆 Ranking / Progreso

Cada juego guarda el **puntaje máximo alcanzado** utilizando `localStorage`. Este se muestra en la página principal como referencia del jugador.

---

## ✨ Créditos

Proyecto desarrollado por **Samuel Macias Galvis** como parte de su aprendizaje práctico en JavaScript.

📧 Contacto: samuelmagal10@gmail.com  

---
