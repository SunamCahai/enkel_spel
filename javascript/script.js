console.log("Choose your move by writing rock, paper or scissors"); // Instruction for Player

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

const humanSelection = getHumanChoice();
const computerSelection = getComputerChoice(3);


const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

async function playGame() {                                                    //Run 6 rounds
    humanScore = 0;
    computerScore = 0;
    const display = document.querySelector(".meow");

    for (let i = 0; i < 5; i++) {
        const humanSelection = getHumanChoice();
        const computerSelection = getComputerChoice(3);
        
        const roundResult = playRound(humanSelection, computerSelection);
        
        display.innerText = `Round ${i + 1}: ${roundResult}\nScore: ${humanScore}:${computerScore}`;
        
        await sleep(2000); 
    }

    if (humanScore > computerScore) {
        display.innerText = " YOU WON THE GAME! Here take your 💰";
    } else if (humanScore < computerScore) {
        display.innerText = "GAME OVER! 😮";
    } else {
        display.innerText = "IT'S A TIE!  🗿 ";
    }
}

playGame();         //Run the game
