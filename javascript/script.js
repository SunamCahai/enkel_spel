
//Score variables
let humanScore = 0;
let computerScore = 0;

function getComputerChoice(MAX) {                     //Robot move
    let [a, b, c] = ["rock", "paper", "scissors"];
    let randomnumber = (Math.random() * MAX);
    if (randomnumber <=  1) {
        return a;
    } else if (randomnumber > 1 && randomnumber <= 2) {
        return b;
    }
    else return c;
}

function getHumanChoice() {                            //Human move
    const choices = ["rock", "paper", "scissors"];
    let hChoice = prompt("What's your move?");
    if (hChoice) {
        hChoice = hChoice.toLowerCase().trim();
    }

    if (choices.includes(hChoice)) {
        return hChoice;
    } else {
        return "Please choose: rock, paper, or scissors";
    }
}



function playRound(humanChoice, computerChoice) {       //Play One round
  if (humanChoice == computerChoice) {
    return "Even";
  } else if ((humanChoice == "rock" && computerChoice == "scissors") || (humanChoice == "paper" && computerChoice == "rock") || (humanChoice == "scissors" && computerChoice == "paper")) {
        humanScore += 1;
        return `You win! ${humanChoice} beats ${computerChoice}`;
  } else {
        computerScore += 1;
        return `You Loose! ${computerChoice} beats ${humanChoice}`;
  }

}

const button1 = document.querySelector(".btn");
const button2 = document.querySelector(".sbtn");
const button3 = document.querySelector(".tbtn");

const res = document.querySelector('div.results');
const counter = 0;

function callplayRound(choice) {                         //Calls playRound after each click
    if (humanScore < 5 && computerScore < 5) {
        const humanSelection = choice;
        const computerSelection = getComputerChoice(3);
        const result = playRound(humanSelection, computerSelection);
        const score = ` | Score: Human ${humanScore} - Computer ${computerScore}`;
        res.textContent = result + score; 
    } else if (humanScore == 5) {
        res.textContent = "🏆Human WIN!🏆";
    } else if (computerScore == 5) {
        res.textContent = "😱Computer WIN!😱";
    } else res.textContent = "🗿TIER🗿";
}

button1.addEventListener('click', () => callplayRound('rock'));
button2.addEventListener('click', () => callplayRound('paper'));
button3.addEventListener('click', () => callplayRound('scissors'));