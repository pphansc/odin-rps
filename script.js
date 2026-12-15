let humanScore = 0;
let computerScore = 0;

function getComputerChoice() {
    const choice = Math.floor(Math.random()*3);
    const options = ["rock", "paper", "scissors"];
    return options[choice];
}

function getHumanChoice() {
    return prompt("Please pick rock, paper or scissors")
}

function playRound(a, b) {
    a = a.toLowerCase();
    if (a == b){
        console.log("You tied")
    }
    else if ((a==="rock" && b==="scissors") || (a==="paper" && b==="rock") || (a==="scissors" && b==="paper")){
        humanScore++;
        console.log("You win! your %s beats their %s", a, b)
    }
    else {
        computerScore++;
        console.log("You lose... their %s beats your %s", b, a)
    }
}

function playGame(rounds) {
    for (i=0;i<rounds;i++) {
        playRound(getHumanChoice(), getComputerChoice())
    }
    if (humanScore > computerScore) {
        console.log("You have Won with a score of %s against %s", humanScore, computerScore);
    }
    else if (humanScore < computerScore) {
        console.log("You have Lost with a score of %s against %s", humanScore, computerScore);
    }
    else {
        console.log("You tied with a score of %s", humanScore);
    }
}

playGame(5);
