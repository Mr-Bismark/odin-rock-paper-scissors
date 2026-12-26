let humanScore = 0;
let computerScore = 0;

function getComputerChoice() {
  //Generate random number
  let rand = Math.floor(Math.random() * 3) + 1;

  //Determine computer choice from random number

  if (rand == 1) {
    return "rock";
  } else if (rand == 2) {
    return "paper";
  } else {
    return "scissors";
  }
}

function playRound(humanChoice) {
  const matchResult = document.querySelector(".matchRes");
  const computerChoice = getComputerChoice();
  const compScore = document.querySelector("#compScore");
  const humScore = document.querySelector("#humScore");

  console.log(`${humanChoice} || ${computerChoice}`);
  //Determine winner
  if (computerChoice == humanChoice) {
    matchResult.textContent = `It's a draw`;
  } else if (humanChoice == "rock" && computerChoice == "scissors") {
    matchResult.textContent = `You win`;
    humanScore++;
  } else if (humanChoice == "paper" && computerChoice == "rock") {
    matchResult.textContent = `You win`;
    humanScore++;
  } else if (humanChoice == "scissors" && computerChoice == "paper") {
    matchResult.textContent = `You win`;
    humanScore++;
  } else if (computerChoice == "rock" && humanChoice == "scissors") {
    matchResult.textContent = `You lose`;
    computerScore++;
  } else if (computerChoice == "paper" && humanChoice == "rock") {
    matchResult.textContent = `You lose`;
    computerScore++;
  } else if (computerChoice == "scissors" && humanChoice == "paper") {
    matchResult.textContent = `You lose`;
    computerScore++;
  }

  compScore.textContent = `${computerScore}`;
  humScore.textContent = `${humanScore}`;

  if (computerScore == 5 || humanScore == 5) {
    showScores();
  }
}

function showScores() {
  console.log(
    "Human scored: " + humanScore + " | Computer scored: " + computerScore,
  );
  if (humanScore > computerScore) {
    console.log("Player wins!!!");
  } else if (computerScore > humanScore) {
    console.log("Computer wins!!!");
  }
}
