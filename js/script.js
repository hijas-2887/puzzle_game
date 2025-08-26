const puzzle = document.getElementById("puzzle");

let tiles = [1, 2, 3, 4, 5, 6, 7, 8, ""];
tiles = tiles.sort(() => Math.random() - 0.5);

function drawPuzzle() {
  puzzle.innerHTML = "";
  tiles.forEach((tile, index) => {
    const div = document.createElement("div");
    div.className = "tile";
    div.textContent = tile;
    div.addEventListener("click", () => moveTile(index));
    puzzle.appendChild(div);
  });
}

function moveTile(index) {
  const emptyIndex = tiles.indexOf("");
  const validMoves = [index - 1, index + 1, index - 3, index + 3];
  if (validMoves.includes(emptyIndex)) {
    [tiles[index], tiles[emptyIndex]] = [tiles[emptyIndex], tiles[index]];
    drawPuzzle();
  }
}

drawPuzzle();
