let playerScore = 0;
let compScore = 0;

const choices = ['rock', 'paper', 'scissors'];

const rockBtn = document.querySelector(".rock");
const paperBtn = document.querySelector(".paper");
const scissorsBtn = document.querySelector(".scissors");
const resetBtn = document.querySelector(".reset");

rockBtn.addEventListener("click", () => playGame("rock"))
paperBtn.addEventListener("click", () => playGame("paper"))
scissorsBtn.addEventListener("click", () => playGame("scissors"))

function playGame(playerChoice){
    const compChoice = choices[Math.floor(Math.random() * 3)];

    let result = '';

    if(playerChoice === compChoice){
        result = "IT'S A TIE";
        document.querySelector(".result").style = "color:black";
        document.querySelector(".detail").style = "color:black";
    }else if(
        (playerChoice === 'rock' && compChoice === 'scissors') ||
        (playerChoice === 'paper' && compChoice === 'rock') ||
        (playerChoice === 'scissors' && compChoice === 'paper')
    ){
        result = 'YOU WIN!';
        playerScore++;
        document.querySelector(".result").style = "color:green";
        document.querySelector(".detail").style = "color:green";
    }else{
        result = "YOU LOSE!";
        compScore++;
        document.querySelector(".result").style = "color:red";
        document.querySelector(".detail").style = "color:red";
    }

    document.querySelector("#player-score").textContent = playerScore;
    document.querySelector("#comp-score").textContent = compScore;
    document.querySelector(".result").textContent = result;
    document.querySelector('.detail').textContent = `You chose ${playerChoice} - Computer chose ${compChoice}`;
}

function resetGame(){
    playerScore = 0;
    compScore = 0;
    document.querySelector("#player-score").textContent = playerScore;
    document.querySelector("#comp-score").textContent = compScore;
    document.querySelector(".result").textContent = "Choose your move to start";
    document.querySelector('.detail').textContent = '';
}

resetBtn.addEventListener("click", resetGame);

