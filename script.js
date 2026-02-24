const hour = document.getElementById('hour');
const minute = document.getElementById('minute');
const second = document.getElementById('second');

const btn = document.querySelector('.btn');
const pause = document.querySelector('.pause');
const reset = document.querySelector('.reset');

const hourdisplay = document.getElementById('hourdisplay');
const minutedisplay = document.getElementById('minutedisplay');
const seconddisplay = document.getElementById('seconddisplay');



let totalSeconds = 0;
let t;

function updateDisplay() {
    const h = Math.floor(totalSeconds / 3600);
    const m = Math.floor((totalSeconds % 3600) / 60);
    const s = totalSeconds % 60;

    hourdisplay.textContent = h.toString().padStart(2, '0');
    minutedisplay.textContent = m.toString().padStart(2, '0');
    seconddisplay.textContent = s.toString().padStart(2, '0');
}

function countdown() {
    if (totalSeconds > 0) {
        totalSeconds--;
        updateDisplay();
    } else {
        clearInterval(t);
        alert("⏰ Time's Up!");
        btn.style.display = 'block';
        pause.style.display = 'none';
        hour.style.display = "inline-block";
        minute.style.display = "inline-block";
        second.style.display = "inline-block";
        
    }
}

btn.addEventListener("click", () => {
    const h = parseInt(hour.value) || 0;
    const m = parseInt(minute.value) || 0;
    const s = parseInt(second.value) || 0;

    totalSeconds = h * 3600 + m * 60 + s;

    if (totalSeconds <= 0) {
        alert("Please enter a valid time!");
       
        return;
    }

    updateDisplay();

    t = setInterval(countdown, 1000);

        btn.style.display = "none";
        pause.style.display = "inline-block";

    hour.style.display = "none"
    minute.style.display = "none"
    second.style.display = "none"

});

pause.addEventListener("click", () => {
    clearInterval(t);
    btn.style.display = "inline-block";
    pause.style.display = "none";
});

reset.addEventListener("click", () => {
    clearInterval(t);
    totalSeconds = 0;
    updateDisplay();

    hour.value = '';
    minute.value = '';
    second.value = '';

    btn.style.display = "inline-block";
    pause.style.display = "none";

    hour.style.display = "inline-block";
    minute.style.display = "inline-block";
    second.style.display = "inline-block";
});
