const timerDisplay = document.querySelector(".timer-display");
const startButton = document.querySelector(".start-button");
const pauseButton = document.querySelector(".pause-button");
const resetButton = document.querySelector(".reset-button");
let timeLeft = 50 * 60;
let timer;
startButton.addEventListener("click", function () {
  timer = setInterval(function() {
    if (timeLeft > 0) {
      timeLeft--;
      updateTimer();
    }
  }, 1000);
});
function updateTimer() {
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  timerDisplay.textContent =
    `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}
updateTimer();
