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


function playGame() {                                 //Call one round func 6 times
    humanScore = 0;
    computerScore = 0;
    for (let i=0; i < 5; i++) {
         console.log(`--- Round ${i + 1} ---`);
        const humanSelection = getHumanChoice();
        const computerSelection = getComputerChoice(3);
        console.log(playRound(humanSelection, computerSelection));
        console.log(`Score: Human ${humanScore} - Computer ${computerScore}`);
    }
    if (humanScore > computerScore) {
        console.log("CONGRATULATIONS! You won the game!");
    } else if (humanScore < computerScore) {
        console.log("GAME OVER! Computer won.");
    } else {
        console.log("It's a tie game!");
    }
}
playGame();         //Run the game
