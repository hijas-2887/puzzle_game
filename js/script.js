const gameBoard = document.getElementById("gameBoard");
const darkModeToggle = document.getElementById("darkModeToggle");
const moveSound = new Audio("sound/move.mp3");


let tiles = [];

function createBoard() {
  gameBoard.innerHTML = "";
  let numbers = [...Array(15).keys()].map(n => n + 1); // 1–15
  numbers.push(""); // empty tile

  // shuffle numbers
  numbers.sort(() => Math.random() - 0.5);

  tiles = numbers;

  numbers.forEach(num => {
    const tile = document.createElement("div");
    tile.classList.add("tile");
    if (num === "") {
      tile.classList.add("empty");
    } else {
      tile.textContent = num;
      tile.addEventListener("click", () => moveTile(num));
    }
    gameBoard.appendChild(tile);
  });
}

function moveTile(num) {
  const index = tiles.indexOf(num);
  const emptyIndex = tiles.indexOf("");

  // valid moves: left, right, up, down
  const validMoves = [
    emptyIndex - 1, emptyIndex + 1,
    emptyIndex - 4, emptyIndex + 4
  ];

  if (validMoves.includes(index)) {
    // swap
    [tiles[index], tiles[emptyIndex]] = [tiles[emptyIndex], tiles[index]];
    renderBoard();
  }
 
  function checkWin() {
  // The winning state is 1–15 followed by ""
  const winning = [...Array(15).keys()].map(n => n + 1).concat("");
  if (JSON.stringify(tiles) === JSON.stringify(winning)) {
    alert("🎉 You Won the Puzzle! 🎉"); // Replace this with your styled win popup later
  }
}
  checkWin();
}

function renderBoard() {
  gameBoard.innerHTML = "";
  tiles.forEach(num => {
    const tile = document.createElement("div");
    tile.classList.add("tile");
    if (num === "") {
      tile.classList.add("empty");
    } else {
      tile.textContent = num;
      tile.addEventListener("click", () => moveTile(num));
    }
    gameBoard.appendChild(tile);
  });
}

function moveTile(num) {
  const index = tiles.indexOf(num);
  const emptyIndex = tiles.indexOf("");

  // valid moves: left, right, up, down
  const validMoves = [
    emptyIndex - 1, emptyIndex + 1,
    emptyIndex - 4, emptyIndex + 4
  ];

  if (validMoves.includes(index)) {
    // swap
    [tiles[index], tiles[emptyIndex]] = [tiles[emptyIndex], tiles[index]];

    // ✅ play sound
    moveSound.play();

    renderBoard();
  }
}

// Dark mode toggle
darkModeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
});

createBoard();


// Start game
createBoard();
