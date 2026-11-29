const ROWS = 6;
const COLS = 3;

let board = [];
let currentPlayer = "red";
let gameOver = false;

const boardElement = document.getElementById("board");
const statusElement = document.getElementById("status");
const restartButton = document.getElementById("Rst-btn");

function dropDisc(col) {
  if (gameOver) return;

  for (let r = ROWS - 1; r >= 0; r--) {
    if (board[r][col] === null) {
      board[r][col] = currentPlayer;

      const cell = document.querySelector(
        `.cell[data-row="${r}"][data-col="${col}"]`
      );
      cell.classList.add(currentPlayer);

      // Did this move win the game?
      if (checkWin(currentPlayer)) {
        const name = currentPlayer === "red" ? "Red" : "Yellow";
        statusElement.textContent = name + " Wins!";
        gameOver = true;
        return;
      }

      // Is the board full with no winner?
      if (isBoardFull()) {
        statusElement.textContent = "It's a Draw!";
        gameOver = true;
        return;
      }

      // Otherwise, switch turns
      if (currentPlayer === "red") {
        currentPlayer = "yellow";
        statusElement.textContent = "Yellow's Turn";
      } else {
        currentPlayer = "red";
        statusElement.textContent = "Red's Turn";
      }

      return;
    }
  }
}

function checkLine(startRow, startCol, rowChange, colChange, player) {
  for (let i = 0; i < 3; i++) {
    const r = startRow + i * rowChange;
    const c = startCol + i * colChange;

    if (r < 0 || r >= ROWS || c < 0 || c >= COLS) {
      return false;
    }
    if (board[r][c] !== player) {
      return false;
    }
  }
  return true;
}

function checkWin(player) {
  const directions = [
    [0, 1],   // across
    [1, 0],   // down
    [1, 1],   // diagonal down-right
    [1, -1]   // diagonal down-left
  ];

  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      for (const [rowChange, colChange] of directions) {
        if (checkLine(r, c, rowChange, colChange, player)) {
          return true;
        }
      }
    }
  }
  return false;
}

function isBoardFull() {
  // If the top row has no empty slots, every column is full
  for (let c = 0; c < COLS; c++) {
    if (board[0][c] === null) {
      return false;
    }
  }
  return true;
}

function createBoard() {
  // Reset the game state
  board = [];
  boardElement.innerHTML = "";
  currentPlayer = "red";
  gameOver = false;
  statusElement.textContent = "Red's Turn";

  // Build the 2D array (6 rows x 3 columns of null)
  for (let r = 0; r < ROWS; r++) {
    const row = [];
    for (let c = 0; c < COLS; c++) {
      row.push(null);
    }
    board.push(row);
  }

  // Build the columns and cells on the page
  for (let c = 0; c < COLS; c++) {
    const column = document.createElement("div");
    column.classList.add("column");
    column.dataset.col = c;
    column.addEventListener("click", function () {
      dropDisc(c);
    });

    for (let r = 0; r < ROWS; r++) {
      const cell = document.createElement("div");
      cell.classList.add("cell");
      cell.dataset.row = r;
      cell.dataset.col = c;
      column.appendChild(cell);
    }

    boardElement.appendChild(column);
  }
}

restartButton.addEventListener("click", createBoard);

createBoard();