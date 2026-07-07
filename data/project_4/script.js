(function () {
  "use strict";

  const MIN = 1;
  const MAX = 100;

  const form = document.getElementById("guess-form");
  const input = document.getElementById("guess-input");
  const message = document.getElementById("message");
  const attemptsEl = document.getElementById("attempts");
  const resetBtn = document.getElementById("reset-btn");

  let target;
  let attempts;
  let gameOver;

  function randomTarget() {
    return Math.floor(Math.random() * (MAX - MIN + 1)) + MIN;
  }

  function setMessage(text, type) {
    message.textContent = text;
    message.className = "message" + (type ? " " + type : "");
  }

  function startGame() {
    target = randomTarget();
    attempts = 0;
    gameOver = false;
    attemptsEl.textContent = "0";
    input.value = "";
    input.disabled = false;
    setMessage("Make your first guess!");
    input.focus();
  }

  function handleGuess(event) {
    event.preventDefault();
    if (gameOver) return;

    const guess = Number(input.value);

    if (!Number.isInteger(guess) || guess < MIN || guess > MAX) {
      setMessage(`Please enter a whole number between ${MIN} and ${MAX}.`, "error");
      return;
    }

    attempts += 1;
    attemptsEl.textContent = String(attempts);

    if (guess === target) {
      const tries = attempts === 1 ? "1 try" : `${attempts} tries`;
      setMessage(`🎉 Correct! You got it in ${tries}.`, "win");
      gameOver = true;
      input.disabled = true;
    } else if (guess < target) {
      setMessage("📉 Too low! Try a higher number.", "low");
    } else {
      setMessage("📈 Too high! Try a lower number.", "high");
    }

    input.value = "";
    input.focus();
  }

  form.addEventListener("submit", handleGuess);
  resetBtn.addEventListener("click", startGame);

  startGame();
})();
