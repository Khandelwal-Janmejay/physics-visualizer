// all inputs
const gravity = document.getElementById('gravity');
const startVelocity = document.getElementById('startVelocity');
const angle = document.getElementById('angle');
const startHeight = document.getElementById('startHeight');
const speed = document.getElementById('speed');
const trails = document.getElementById('toggleTrailsButton');
const grid = document.getElementById('toggleGridButton');
const background = document.getElementById('toggleBackgroundButton');
const colorPicker = document.getElementById('colorPicker');
const start = document.getElementById('startButton');
const reset = document.getElementById('resetButton');
const pause = document.getElementById('pauseButton');
const launch = document.getElementById('launchButton');

// canvas
const physicsCanvas = document.getElementById('physicsCanvas');
const ctx = physicsCanvas.getContext('2d');

// outputs
const gravityValue = document.getElementById('gravityValue');
const startVelocityValue = document.getElementById('startVelocityValue');
const angleValue = document.getElementById('angleValue');
const startHeightValue = document.getElementById('startHeightValue');
const speedValue = document.getElementById('speedValue');

// event listeners
gravity.addEventListener('input', updateValues);
startVelocity.addEventListener('input', updateValues);
angle.addEventListener('input', updateValues);
startHeight.addEventListener('input', updateValues);
speed.addEventListener('input', updateValues);
/*trails.addEventListener('click', toggleTrails);
grid.addEventListener('click', toggleGrid);
background.addEventListener('click', toggleBackground);
colorPicker.addEventListener('input', updateColor);
start.addEventListener('click', startSimulation);
reset.addEventListener('click', resetSimulation);
pause.addEventListener('click', pauseSimulation);
launch.addEventListener('click', launchObject);*/

// Global variables
let simulationRunning = false;
let simulationPaused = false;
let showTrails = false;
let showGrid = false;
let showBackground = true;
let projectileColor = '#ff0000';
let currentXvelocity;
let currentYvelocity;
let currentXposition;
let currentYposition;

// Functions
function updateValues() {
    gravityValue.textContent = gravity.value;
    startVelocityValue.textContent = startVelocity.value;
    angleValue.textContent = angle.value;
    startHeightValue.textContent = startHeight.value;
    speedValue.textContent = speed.value;
    drawCannon(0, physicsCanvas.height - startHeight.value, angle.value);
}

function drawCannon(x, y, angle) {
    resetCanvas();
    ctx.save();
    ctx.resetTransform();
    ctx.translate(x, y+35);
    ctx.rotate(-(angle * Math.PI) / 180);
    ctx.fillStyle = 'black';
    ctx.fillRect(1, -35, 75, 35); // cannon barrel
    ctx.restore();
}

function resetCanvas() {
    ctx.clearRect(0, 0, physicsCanvas.width, physicsCanvas.height);
}
