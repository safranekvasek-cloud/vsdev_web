const SIZE = 15;
const WALL = "🧱";
const FLOOR = "▫️";
const PLAYER = "🧍";
const EXIT = "🚪";

let grid = [];
let player = { x: 1, y: 1 };
let exit = { x: SIZE - 2, y: SIZE - 2 };

const mapEl = document.getElementById("map");
const restartBtn = document.getElementById("restart");

function initGrid() {
    grid = Array(SIZE).fill().map(() => Array(SIZE).fill(WALL));
}

function carveMaze() {
    function carve(x, y) {
        grid[y][x] = FLOOR;
        const dirs = [
            [2, 0], [-2, 0], [0, 2], [0, -2]
        ].sort(() => Math.random() - 0.5);

        for (const [dx, dy] of dirs) {
            const nx = x + dx;
            const ny = y + dy;

            if (nx > 0 && nx < SIZE - 1 && ny > 0 && ny < SIZE - 1 && grid[ny][nx] === WALL) {
                grid[y + dy / 2][x + dx / 2] = FLOOR;
                carve(nx, ny);
            }
        }
    }
    carve(1, 1);
}

function render() {
    mapEl.innerHTML = "";
    mapEl.style.gridTemplateColumns = `repeat(${SIZE}, auto)`;

    for (let y = 0; y < SIZE; y++) {
        for (let x = 0; x < SIZE; x++) {
            const tile = document.createElement("div");
            tile.className = "tile";
            tile.dataset.x = x;
            tile.dataset.y = y;

            if (x === player.x && y === player.y) tile.textContent = PLAYER;
            else if (x === exit.x && y === exit.y) tile.textContent = EXIT;
            else tile.textContent = grid[y][x] === WALL ? WALL : FLOOR;

            tile.addEventListener("click", () => tapMove(x, y));

            mapEl.appendChild(tile);
        }
    }
}

function canMove(x, y) {
    if (x < 0 || x >= SIZE || y < 0 || y >= SIZE) return false;
    return grid[y][x] === FLOOR || (x === exit.x && y === exit.y);
}

function tapMove(targetX, targetY) {
    // jednoduchý pathfinding: krok po kroku směrem k cíli
    const dx = Math.sign(targetX - player.x);
    const dy = Math.sign(targetY - player.y);

    const nextX = player.x + dx;
    const nextY = player.y + dy;

    if (canMove(nextX, nextY)) {
        player.x = nextX;
        player.y = nextY;
        render();

        if (player.x === exit.x && player.y === exit.y) {
            setTimeout(() => {
                alert("Našel jsi východ! 🚪🎉");
                startGame();
            }, 50);
        }

        // pokračuj v pohybu, dokud nedojdeš
        if (player.x !== targetX || player.y !== targetY) {
            setTimeout(() => tapMove(targetX, targetY), 60);
        }
    }
}

restartBtn.addEventListener("click", startGame);

function startGame() {
    initGrid();
    carveMaze();
    player = { x: 1, y: 1 };
    exit = { x: SIZE - 2, y: SIZE - 2 };
    render();
}

startGame();
