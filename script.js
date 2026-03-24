const cells = document.querySelectorAll(".cell");
const gameScreen = document.getElementById("gameScreen");
const resultScreen = document.getElementById("resultScreen");
const resultText = document.getElementById("resultText");
const newGameBtn = document.getElementById("newGameBtn");

let currentPlayer = "X";
let gameBoard = ["", "", "", "", "", "", "", "", ""];
let gameActive = true;

function handleCellClick(e) {
    const cell = e.target;
    const index = cell.getAttribute("data-index");

    if (gameBoard[index] !== "" || !gameActive) return;

    gameBoard[index] = currentPlayer;
    cell.textContent = currentPlayer;

    if (checkWinner()) {
        endGame(`${currentPlayer} Wins!`);
        return;
    }

    if (!gameBoard.includes("")) {
        endGame("It's a Draw!");
        return;
    }

    currentPlayer = currentPlayer === "X" ? "O" : "X";
}

function checkWinner() {
    const wins = [
        [0,1,2],[3,4,5],[6,7,8],
        [0,3,6],[1,4,7],[2,5,8],
        [0,4,8],[2,4,6]
    ];

    return wins.some(pattern => {
        const [a,b,c] = pattern;
        return gameBoard[a] && gameBoard[a] === gameBoard[b] && gameBoard[b] === gameBoard[c];
    });
}

function endGame(message) {
    resultText.textContent = message;
    gameScreen.style.display = "none";
    resultScreen.style.display = "flex";
    gameActive = false;
}

function newGame() {
    // Reset
    gameBoard = ["","","","","","","","",""];
    gameActive = true;
    currentPlayer = "X";
    cells.forEach(c => c.textContent = "");

    // Show game screen again
    gameScreen.style.display = "block";
    resultScreen.style.display = "none";
}

cells.forEach(cell => cell.addEventListener("click", handleCellClick));
newGameBtn.addEventListener("click", newGame);

