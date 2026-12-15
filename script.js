let humanScore = 0;
let computerScore = 0;

const anounce = document.querySelector("#anounce")
const humanScoreElement = document.querySelector("#humanScore")
const computerScoreElement = document.querySelector("#computerScore")

function getComputerChoice() {
    const choice = Math.floor(Math.random()*3);
    const options = ["rock", "paper", "scissors"];
    return options[choice];
}

function displayResult(string) {
    anounce.textContent = string;
    humanScoreElement.textContent = humanScore
    computerScoreElement.textContent = computerScore
}

function playRound(choice) {
    const computerChoice = getComputerChoice()
    if (choice === computerChoice){
        displayResult("You tied")
    }
    else if ((choice==="rock" && computerChoice==="scissors") ||
    (choice==="paper" && computerChoice==="rock") ||
    (choice==="scissors" && computerChoice==="paper")){
        humanScore++;
        displayResult(`You win! your ${choice} beats their ${computerChoice}`)
    }
    else {
        computerScore++;
        displayResult(`You lose... their ${computerChoice} beats your ${choice}`)
    }
    
    if (humanScore===5) {
        let msg = `You have Won with a score of ${humanScore} against ${computerScore}`
        if (computerScore===0) msg = `FLAWLESS VICTORY! ${msg}`
        displayResult(msg)
    }
    else if (computerScore===5) {
        let msg = `You have Lost with a score of ${humanScore} against ${computerScore}`
        if (humanScore===0) msg = `HUMILIATING DEFEAT! ${msg}`
        displayResult(msg)
    }
}


function onOptionClicked(e) {
    value = e.currentTarget.id
    playRound(value)
}

const buttons = document.querySelectorAll(".rps-option")
for (let button of buttons){
    button.addEventListener("click", onOptionClicked)
}
