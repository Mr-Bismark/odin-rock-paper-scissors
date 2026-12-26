let humanScore = 0;
let computerScore = 0;
const roundResult = document.querySelector(".roundRes");
const compScore = document.querySelector("#compScore");
const humScore = document.querySelector("#humScore");
const matchResult = document.querySelector(".matchRes");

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
  if (computerScore < 5 && humanScore < 5) {
    const computerChoice = getComputerChoice();

    //Determine winner
    if (computerChoice == humanChoice) {
      matchResult.textContent = `It's a draw`;
    } else if (humanChoice == "rock" && computerChoice == "scissors") {
      matchResult.textContent = `Player +1`;
      humanScore++;
    } else if (humanChoice == "paper" && computerChoice == "rock") {
      matchResult.textContent = `Player +1`;
      humanScore++;
    } else if (humanChoice == "scissors" && computerChoice == "paper") {
      matchResult.textContent = `Player +1`;
      humanScore++;
    } else if (computerChoice == "rock" && humanChoice == "scissors") {
      matchResult.textContent = `Computer +1`;
      computerScore++;
    } else if (computerChoice == "paper" && humanChoice == "rock") {
      matchResult.textContent = `Computer +1`;
      computerScore++;
    } else if (computerChoice == "scissors" && humanChoice == "paper") {
      matchResult.textContent = `Computer +1`;
      computerScore++;
    }

    compScore.textContent = `${computerScore}`;
    humScore.textContent = `${humanScore}`;
  }
  if (computerScore == 5 || humanScore == 5) {
    showScores();
  }
}

function showScores() {
  let stats = `<span id="humStats">You: ${humanScore}</span><span id="compStats">Computer: ${computerScore}</span>`;
  roundResult.innerHTML = `<p>${stats}</p>`;

  if (humanScore > computerScore) {
    roundResult.innerHTML += `<p class="stats">You win!</p>`;
  } else if (computerScore > humanScore) {
    roundResult.innerHTML += `<p class="stats">You lose!</p>`;
  }

  const replay = document.createElement("button");
  replay.textContent = "Play Again";
  replay.className = "replay";

  roundResult.appendChild(replay);
  roundResult.classList.add("show");
  replay.addEventListener("click", reset);
}

function reset() {
  computerScore = 0;
  humanScore = 0;

  roundResult.classList.remove("show");
  matchResult.textContent = `...`;
  roundResult.innerHTML = ``;
  compScore.textContent = `${computerScore}`;
  humScore.textContent = `${humanScore}`;
}
