let currentPlayer = 1;
let score1 = 0;
let score2 = 0;
let targetScore = 50;
let gameOver = false;

const dice1 = document.getElementById('dice1');
const dice2 = document.getElementById('dice2');
const score1Element = document.getElementById('score1');
const score2Element = document.getElementById('score2');
const rollBtn = document.getElementById('rollBtn');
const givingUpBtn = document.getElementById('givingUpBtn');
const newGameBtn = document.getElementById('newGameBtn');
const message = document.getElementById('message');
const player1Div = document.getElementById('player1');
const player2Div = document.getElementById('player2');


function UpdatDisplayPoints() {
    score1Element.textContent = score1;
    score2Element.textContent = score2;
}

function gameWon() {
    gameOver = true;
    message.innerHTML = `<div class="winner-msg">player ${currentPlayer} won</div>`;

}

function SwitchPlayerTurn() {
    currentPlayer = currentPlayer === 1 ? 2 : 1;
    updatePlayerDisplay();
    message.textContent = `player ${currentPlayer} it's your turn.`;

}

givingUpBtn.addEventListener('click', SwitchPlayerTurn);

function rollDice() {
    if (gameOver) return;

    const roll1 = Math.floor(Math.random() * 6) + 1;
    const roll2 = Math.floor(Math.random() * 6) + 1;

    dice1.textContent = roll1;
    dice2.textContent = roll2;

    if (roll1 === roll2) {
        if (currentPlayer === 1) {
            score1 = 0;
        } else {
            score2 = 0;
        }
        UpdatDisplayPoints();
        message.textContent = `Double ${roll1} player ${currentPlayer} score reset`;
        setTimeout(SwitchPlayerTurn, 1500);

    } else {
        if (currentPlayer === 1) {
            score1 += roll1 + roll2;
        } else {
            score2 += roll1 + roll2;
        }
        UpdatDisplayPoints();

        const currentScore = currentPlayer === 1 ? score1 : score2;
        if (currentScore >= targetScore) {
            gameWon();
            return;
        }

        message.textContent = `The result ${roll1} + ${roll2} = ${roll1 + roll2}`;

    }
}


rollBtn.addEventListener('click', rollDice);



function updatePlayerDisplay() {
    if (currentPlayer === 1) {
        player1Div.classList.add('active');
        player2Div.classList.remove('active');
    } else {
        player2Div.classList.add('active');
        player1Div.classList.remove('active');
    }
}



function newGame() {
    currentPlayer = Math.random() < 0.5 ? 1 : 2;
    score1 = 0;
    score2 = 0;
    gameOver = false;

    
    UpdatDisplayPoints();
    updatePlayerDisplay();

}

newGameBtn.addEventListener('click', newGame);


newGame();