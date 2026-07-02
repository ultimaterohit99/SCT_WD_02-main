const display = document.getElementById("display");

const lapTable = document.getElementById("lapTable");

let lapNumber = 1;

function formatTime(milliseconds) {

    const hrs = Math.floor(milliseconds / 3600000);

    const mins = Math.floor((milliseconds % 3600000) / 60000);

    const secs = Math.floor((milliseconds % 60000) / 1000);

    const ms = milliseconds % 1000;

    return (

        String(hrs).padStart(2, "0") +

        ":" +

        String(mins).padStart(2, "0") +

        ":" +

        String(secs).padStart(2, "0") +

        "." +

        String(ms).padStart(3, "0")

    );

}

function updateDisplay(time) {

    display.textContent = formatTime(time);

}

function addLap(time) {

    const row = document.createElement("tr");

    row.innerHTML = `

        <td>${lapNumber}</td>

        <td>${formatTime(time)}</td>

    `;

    lapTable.prepend(row);

    lapNumber++;

}

function clearLaps() {

    lapNumber = 1;

    lapTable.innerHTML = "";

}