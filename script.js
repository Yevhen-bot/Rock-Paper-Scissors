function getComputerChoice() {
    const rand = Math.random()*3;
    if(rand > 2) return "paper";
    else if(rand > 1) return "rock";
    else return "scissors";
}

function playRound(ComputerChoice, PlayerChoice) {
    // 0 - computer wins, 1 - draw, 2 - player
    if (ComputerChoice==PlayerChoice) return 1;
    if (ComputerChoice=="paper" && PlayerChoice=="rock" 
        || ComputerChoice=="rock" && PlayerChoice=="scissors" 
        || ComputerChoice=="scissors" && PlayerChoice=="paper")
        return 0;
    else return 2;
}

const rock = document.querySelector('.rock');
const paper = document.querySelector('.paper');
const scissors = document.querySelector('.scissors');
let playerChoice = "";
let computerChoice = "";
let playerScore = 0;
let computerScore = 0;

const mess = document.querySelector('#message');
const score = document.querySelector('#score');
const game_mess = document.createElement("p");

rock.addEventListener("click", (e) => {
    playerChoice = "rock";
});
paper.addEventListener("click", (e) => {
    playerChoice = "paper";
});
scissors.addEventListener("click", (e) => {
    playerChoice = "scissors";
});

const btns = document.querySelectorAll('.btn');
btns.forEach(btn => btn.addEventListener('click', (e) => {
    computerChoice = getComputerChoice();
    res = playRound(computerChoice, playerChoice);
    game_mess.remove();
    switch (res) {
        case 0: computerScore+=1; renderLoss(); if(computerScore == 5) {renderLossGame()}; break;
        case 1: renderDraw(); break;
        case 2: playerScore+=1; renderVictory(); if(playerScore == 5) {renderVictoryGame()}; break;
    }
}));

function renderVictory() {
    mess.textContent = `Victory! ${playerChoice} beats ${computerChoice}!`;
    score.textContent = `${playerScore} : ${computerScore}`;
}

function renderDraw() {
    mess.textContent = `Draw! Both chose ${playerChoice}!`;
    score.textContent = `${playerScore} : ${computerScore}`;
}

function renderLoss() {
    mess.textContent = `Loss! ${computerChoice} beats ${playerChoice}!`;
    score.textContent = `${playerScore} : ${computerScore}`;
}

function renderLossGame() {
    game_mess.textContent = `Unfortunately, you lost this game..`;
    document.querySelector('body').appendChild(game_mess);
    playerScore = 0;
    computerScore = 0;
}

function renderVictoryGame() {
    game_mess.textContent = `Congratulations, you won!`;
    document.querySelector('body').appendChild(game_mess);
    playerScore = 0;
    computerScore = 0;
}