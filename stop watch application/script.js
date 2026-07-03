const timeDisplay = document.getElementById('timeDisplay');
const startButton = document.getElementById('startButton');
const pauseButton = document.getElementById('pauseButton');
const resetButton = document.getElementById('resetButton');
const lapButton = document.getElementById('lapButton');
const lapsList = document.getElementById('lapsList');
const lapCount = document.getElementById('lapCount');

let startTime = 0;
let elapsedTime = 0;
let timerInterval = null;
let lapIndex = 0;

function formatTime(ms) {
  const totalHundredths = Math.floor(ms / 10);
  const hundredths = totalHundredths % 100;
  const seconds = Math.floor(totalHundredths / 100) % 60;
  const minutes = Math.floor(totalHundredths / 6000);

  const mm = String(minutes).padStart(2, '0');
  const ss = String(seconds).padStart(2, '0');
  const hh = String(hundredths).padStart(2, '0');

  return `${mm}:${ss}:${hh}`;
}

function updateDisplay() {
  timeDisplay.textContent = formatTime(elapsedTime);
}

function setButtons(running) {
  startButton.disabled = running === true;
  pauseButton.disabled = running === false;
  resetButton.disabled = elapsedTime === 0;
  lapButton.disabled = running === false;
}

function startStopwatch() {
  if (timerInterval) return;

  startTime = Date.now() - elapsedTime;
  timerInterval = window.setInterval(() => {
    elapsedTime = Date.now() - startTime;
    updateDisplay();
  }, 10);

  setButtons(true);
}

function pauseStopwatch() {
  if (!timerInterval) return;

  window.clearInterval(timerInterval);
  timerInterval = null;
  setButtons(false);
}

function resetStopwatch() {
  window.clearInterval(timerInterval);
  timerInterval = null;
  elapsedTime = 0;
  lapIndex = 0;
  updateDisplay();
  lapsList.innerHTML = '';
  lapCount.textContent = '0 laps';
  setButtons(false);
}

function recordLap() {
  if (elapsedTime === 0) return;

  lapIndex += 1;
  const lapItem = document.createElement('li');
  lapItem.innerHTML = `<strong>Lap ${lapIndex}</strong><span>${formatTime(elapsedTime)}</span>`;
  lapsList.prepend(lapItem);
  lapCount.textContent = `${lapIndex} ${lapIndex === 1 ? 'lap' : 'laps'}`;
}

startButton.addEventListener('click', startStopwatch);
pauseButton.addEventListener('click', pauseStopwatch);
resetButton.addEventListener('click', resetStopwatch);
lapButton.addEventListener('click', recordLap);

updateDisplay();
setButtons(false);
