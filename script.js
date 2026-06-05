let seconds = 0;
let minutes = 0;
let hours = 0;
let timer = null;

const display = document.getElementById("display");

document.getElementById('start').addEventListener('click', () => {
    if(timer) return; 
    timer = setInterval(()=>{
        seconds++;
        if(seconds == 60){
            seconds =0;
            minutes++;
        }

        if(minutes ==60){
            minutes = 0;
            hours++;
        }
        updateCount();
    },1000)
});

document.getElementById("stop").addEventListener('click', () => {
        clearInterval(timer);
        timer = null;
    });

document.getElementById("reset").addEventListener('click', () => {
     clearInterval(timer);
        timer = null;
        seconds = 0;
        minutes = 0;
        hours = 0;
        updateCount();
});

function updateCount() {
display.textContent =
    `${hours.toString().padStart(2,'0')}:` +
    `${minutes.toString().padStart(2,'0')}:` +
    `${seconds.toString().padStart(2,'0')}`;
}                   