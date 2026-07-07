(function () {
  "use strict";

  var MIN = 1;
  var MAX = 100;

  var form = document.getElementById("guess-form");
  var input = document.getElementById("guess-input");
  var message = document.getElementById("message");
  var attemptsEl = document.getElementById("attempts");
  var resetBtn = document.getElementById("reset-btn");

  var secret;
  var attempts;
  var gameOver;

  function randomNumber() {
    return Math.floor(Math.random() * (MAX - MIN + 1)) + MIN;
  }

  function setMessage(text, type) {
    message.textContent = text;
    message.className = "message" + (type ? " " + type : "");
  }

  function newGame() {
    secret = randomNumber();
    attempts = 0;
    gameOver = false;
    attemptsEl.textContent = "Attempts: 0";
    setMessage("Make your first guess!");
    input.value = "";
    input.disabled = false;
    input.focus();
  }

  function handleGuess(event) {
    event.preventDefault();
    if (gameOver) {
      return;
    }

    var guess = Number(input.value);

    if (!input.value || !Number.isInteger(guess) || guess < MIN || guess > MAX) {
      setMessage("Enter a whole number between " + MIN + " and " + MAX + ".", "error");
      return;
    }

    attempts += 1;
    attemptsEl.textContent = "Attempts: " + attempts;

    if (guess === secret) {
      setMessage("Correct! " + secret + " in " + attempts + " tr" + (attempts === 1 ? "y" : "ies") + ".", "win");
      gameOver = true;
      input.disabled = true;
    } else if (guess < secret) {
      setMessage("Too low. Try higher!", "low");
    } else {
      setMessage("Too high. Try lower!", "high");
    }

    input.value = "";
    input.focus();
  }

  form.addEventListener("submit", handleGuess);
  resetBtn.addEventListener("click", newGame);

  newGame();
})();
