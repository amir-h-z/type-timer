const stopwatch = document.getElementById("stopwatch")
const restartBtn = document.getElementById("restart")
const start = document.getElementById("input")
const textCheck = document.getElementById("text")


var timer = [0, 0, 0, 0];
var timerRuner = false;
var interval;

function timeDisplay(time) {
    return time <= 9 ? "0" + time : time;
}

function runTimer() {
    let time = timeDisplay(timer[0])+":"+timeDisplay(timer[1])+":"+timeDisplay(timer[2]);
    stopwatch.innerHTML = time;
    timer[3] ++;
    timer[0] = Math.floor(timer[3] / 100 / 60);
    timer[1] = Math.floor(timer[3] / 100) %60;
    timer[2] = Math.floor(timer[3] - timer[1]*100 - timer[0]*6000);
}

function startTimer() {
    let textLength = start.value.length;
    if (textLength == 0 && !timerRuner) {
        timerRuner = true;
        interval = setInterval(runTimer, 10)
    }
}

function restartTimer() {
    clearInterval(interval);
    timer = [0, 0, 0, 0];
    timerRuner = false;
    interval = null
    start.value = "";
    stopwatch.innerHTML = "00:00:00";
    start.focus();
}

function stopTimer() {
    if (start.value == textCheck.innerText) {
        clearInterval(interval);
    }
}

start.addEventListener("keypress", startTimer);
restartBtn.addEventListener("click", restartTimer);
start.addEventListener("keyup", stopTimer)
