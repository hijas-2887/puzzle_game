const container = document.getElementById("puzzle-container");
const moveSound = new Audio("sounds/move.mp3");

let tiles = [];
let size = 4; // 4x4 puzzle

function createPuzzle() {
  container.innerHTML = "";
  tiles = [];

  // Create tiles numbered 1 to 15
  for (let i = 1; i < size * size; i++) {
    tiles.push(i);
  }
  tiles.push(""); // empty tile

  render();
}

function render() {
  container.innerHTML = "";
  tiles.forEach((value, i) => {
    const tile = document.createElement("div");
    tile.classList.add("tile");
    if (value === "") {
      tile.classList.add("empty");
    } else {
      tile.textContent = value;
      tile.addEventListener("click", () => moveTile(i));
    }
    container.appendChild(tile);
  });
}

function moveTile(index) {
  const emptyIndex = tiles.indexOf("");

  // Check if tile is adjacent to empty space
  if (
    index === emptyIndex - 1 && emptyIndex % size !== 0 ||
    index === emptyIndex + 1 && index % size !== 0 ||
    index === emptyIndex - size ||
    index === emptyIndex + size
  ) {
    // Swap
    [tiles[index], tiles[emptyIndex]] = [tiles[emptyIndex], tiles[index]];
    render();

    // Play sound effect
    moveSound.currentTime = 0; 
    moveSound.play();
  }
}

// Dark mode toggle
document.getElementById("toggleDark").addEventListener("click", () => {
  document.body.classList.toggle("dark");
});

// Start game
createPuzzle();
