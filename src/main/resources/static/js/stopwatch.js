class Stopwatch {

    constructor() {

        this.startTime = 0;
        this.elapsedTime = 0;
        this.interval = null;
        this.running = false;

    }

    start(updateCallback) {

        if (this.running) return;

        this.running = true;

        this.startTime = Date.now() - this.elapsedTime;

        this.interval = setInterval(() => {

            this.elapsedTime = Date.now() - this.startTime;

            updateCallback(this.elapsedTime);

        }, 10);

    }

    pause() {

        if (!this.running) return;

        clearInterval(this.interval);

        this.running = false;

    }

    reset(updateCallback) {

        clearInterval(this.interval);

        this.running = false;

        this.elapsedTime = 0;

        updateCallback(0);

    }

    getElapsedTime() {

        return this.elapsedTime;

    }

}