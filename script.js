function getComputerChoice() {
    let rand =  Math.floor(Math.random() * 3) + 1;
    if (rand === 1) return 'rock';
    if (rand === 2) return 'paper';
    if (rand === 3) return 'scissors';
}

function getHumanChoice() {
    return prompt('Enter your choice', 'rock');
}

function playRound(humanChoice, computerChoice) {
    let h = humanChoice.toLowerCase();
    let c = computerChoice.toLowerCase();
    let result;
    let winner;

    if (h === c) result = 'It\'s a draw!';

    if (h === 'rock' && c === 'paper'|| h === 'scissors' && c === 'rock' || h === 'paper' && c === 'scissors') {
        result = `You lose! ${c} beats ${h}`;
        winner = 1;

    }

    if (h === 'rock' && c === 'scissors' || h === 'paper' && c === 'rock' || h === 'scissors' && c === 'paper') {
        result = `You win! ${h} beats ${c}`;
        winner = 2;
    }

    console.log(result);
    return winner;
}

function playGame() {
    let humanScore = 0;
    let computerScore = 0;
    
    for (let i = 0; i < 5; i++) {
        const humanSelection = getHumanChoice();
        const computerSelection = getComputerChoice();
        const winner = playRound(humanSelection, computerSelection);

        if (winner === 1) computerScore++;
        if (winner === 2) humanScore++;
    }

    console.log(humanScore, computerScore);
}

playGame()