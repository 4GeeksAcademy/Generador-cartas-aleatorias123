import "bootstrap";
import "./style.css";


import "./assets/img/rigo-baby.jpg";
import "./assets/img/4geeks.ico";

window.onload = function () {
  console.log("JavaScript cargado");

  const values = [
    "A", "2", "3", "4", "5", "6",
    "7", "8", "9", "10", "J", "Q", "K"
  ];

  const suits = [
    { symbol: "♥", className: "heart" },
    { symbol: "♦", className: "diamond" },
    { symbol: "♠", className: "spade" },
    { symbol: "♣", className: "club" }
  ];

  const randomValue =
    values[Math.floor(Math.random() * values.length)];

  const randomSuit =
    suits[Math.floor(Math.random() * suits.length)];

  const card = document.querySelector("#card");
  const topSuit = document.querySelector("#topSuit");
  const bottomSuit = document.querySelector("#bottomSuit");
  const cardValue = document.querySelector("#cardValue");

  // Reiniciar clases
  card.className = "playing-card";

  // Agregar color del palo
  card.classList.add(randomSuit.className);

  // Insertar contenido
  topSuit.textContent = randomSuit.symbol;
  bottomSuit.textContent = randomSuit.symbol;
  cardValue.textContent = randomValue;
}; 