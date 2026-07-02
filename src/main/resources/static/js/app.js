const stopwatch = new Stopwatch();

const startBtn = document.getElementById("startBtn");

const pauseBtn = document.getElementById("pauseBtn");

const resetBtn = document.getElementById("resetBtn");

const lapBtn = document.getElementById("lapBtn");

startBtn.addEventListener("click", () => {

    stopwatch.start(updateDisplay);

});

pauseBtn.addEventListener("click", () => {

    stopwatch.pause();

});

resetBtn.addEventListener("click", () => {

    stopwatch.reset(updateDisplay);

    clearLaps();

});

lapBtn.addEventListener("click", () => {

    if (stopwatch.running) {

        addLap(stopwatch.getElapsedTime());

    }

});