let score = 0;
let hitVal = 0;
let timerInterval;

const pbtm = document.querySelector('.pbtm');
const overlay = document.querySelector('#overlay');
const statusText = document.querySelector('#status-text');
const scoreDisplay = document.querySelector('#score-display');
const playBtn = document.querySelector('#play-btn');

function makeBubbles() {
    pbtm.innerHTML = "";

    const panelWidth = pbtm.clientWidth;
    const panelHeight = pbtm.clientHeight;

    const bubbleArea = 92 * 92;
    const totalArea = panelWidth * panelHeight;
    const bubbleCount = Math.floor(totalArea / bubbleArea) + 10; // Extra padding bubbles

    let clutter = "";
    for (let i = 0; i < bubbleCount; i++) {
        let rn = Math.floor(Math.random() * 10);
        clutter += `<div class="bubble">${rn}</div>`;
    }
    pbtm.innerHTML = clutter;
}

function getNewHit() {
    hitVal = Math.floor(Math.random() * 10);
    document.querySelector('#hit').textContent = hitVal;
}

function runTimer() {
    timerInterval = setInterval(() => {
        if (timer > 0) {
            timer--;
            document.querySelector('#timer').textContent = timer;
        } else {
            clearInterval(timerInterval);
            gameOver();
        }
    }, 1000);
}

function gameOver() {
    statusText.textContent = "Time's Up!";
    scoreDisplay.innerHTML = `Your Score: <strong>${score}</strong>`;
    playBtn.textContent = "Restart Game";
    overlay.classList.remove('hidden');
    pbtm.innerHTML = "";
}

function startGame() {
    timer = 20;
    score = 0;
    document.querySelector('#score').textContent = score;
    document.querySelector('#timer').textContent = timer;

    overlay.classList.add('hidden');

    makeBubbles();
    getNewHit();
    clearInterval(timerInterval);
    runTimer();
}

playBtn.addEventListener('click', startGame);

pbtm.addEventListener('click', (e) => {
    if (e.target.classList.contains('bubble')) {
        let clickedNum = Number(e.target.textContent);
        if (clickedNum === hitVal) {
            score += 10;
            document.querySelector('#score').textContent = score;
            makeBubbles();
            getNewHit();
        }
    }
});

