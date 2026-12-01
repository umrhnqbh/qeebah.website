// DIGITAL CLOCK & DATE
function updateClock() {

    const clock = document.getElementById("digital-clock");
    const dateDisplay = document.getElementById("digital-date");

    if (!clock || !dateDisplay) return;

    const now = new Date();

    const time = now.toLocaleTimeString('en-MY', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true
    });

    const date = now.toLocaleDateString('en-MY', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric'
    });

    clock.textContent = time;
    dateDisplay.textContent = date;
}

updateClock();
setInterval(updateClock, 1000);