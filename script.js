const SIZE = 15;
const WALL = "🧱";
const FLOOR = "▫️";
const PLAYER = "🧍";
const EXIT = "🚪";
const ENEMY = "👾";

let grid = [];
let player = { x: 1, y: 1 };
let exit = { x: SIZE - 2, y: SIZE - 2 };
let enemy = { x: 3, y: 3 };
let enemyInterval;

const mapEl = document.getElementById("map");
const restartBtn = document.getElementById("restart");
const controlButtons = document.querySelectorAll("#controls button");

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

            if (x === player.x && y === player.y) tile.textContent = PLAYER;
            else if (x === exit.x && y === exit.y) tile.textContent = EXIT;
            else if (x === enemy.x && y === enemy.y) tile.textContent = ENEMY;
            else tile.textContent = grid[y][x] === WALL ? WALL : FLOOR;

            mapEl.appendChild(tile);
        }
    }
}

function canMove(x, y) {
    if (x < 0 || x >= SIZE || y < 0 || y >= SIZE) return false;
    return grid[y][x] === FLOOR || (x === exit.x && y === exit.y);
}

function move(dx, dy) {
    const nx = player.x + dx;
    const ny = player.y + dy;

    if (!canMove(nx, ny)) return;

    player.x = nx;
    player.y = ny;

    if (player.x === enemy.x && player.y === enemy.y) {
        alert("Nepřítel tě chytil! 👾❌");
        startGame();
        return;
    }

    if (player.x === exit.x && player.y === exit.y) {
        alert("Našel jsi východ! 🚪🎉");
        startGame();
        return;
    }

    render();
}

function moveEnemy() {
    const dx = Math.sign(player.x - enemy.x);
    const dy = Math.sign(player.y - enemy.y);

    const tryMoves = [
        [dx, 0],
        [0, dy],
        [dx, dy],
        [-dx, dy],
        [dx, -dy]
    ];

    for (const [mx, my] of tryMoves) {
        const nx = enemy.x + mx;
        const ny = enemy.y + my;

        if (canMove(nx, ny)) {
            enemy.x = nx;
            enemy.y = ny;
            break;
        }
    }

    if (enemy.x === player.x && enemy.y === player.y) {
        alert("Nepřítel tě chytil! 👾❌");
        startGame();
        return;
    }

    render();
}

restartBtn.addEventListener("click", startGame);

controlButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        const dir = btn.dataset.dir;
        if (dir === "up") move(0, -1);
        if (dir === "down") move(0, 1);
        if (dir === "left") move(-1, 0);
        if (dir === "right") move(1, 0);
    });
});

document.addEventListener("keydown", e => {
    if (e.key === "ArrowUp") move(0, -1);
    if (e.key === "ArrowDown") move(0, 1);
    if (e.key === "ArrowLeft") move(-1, 0);
    if (e.key === "ArrowRight") move(1, 0);
});

function startGame() {
    initGrid();
    carveMaze();
    player = { x: 1, y: 1 };
    exit = { x: SIZE - 2, y: SIZE - 2 };

    enemy = {
        x: Math.floor(Math.random() * (SIZE - 4)) + 2,
        y: Math.floor(Math.random() * (SIZE - 4)) + 2
    };

    render();

    clearInterval(enemyInterval);
    enemyInterval = setInterval(moveEnemy, 400);
}

window.onload = startGame;
