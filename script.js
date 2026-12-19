// all inputs
const gravity = document.getElementById('gravity');
const startVelocity = document.getElementById('startVelocity');
const angle = document.getElementById('angle');
const startHeight = document.getElementById('startHeight');
const speed = document.getElementById('speed');
const trails = document.getElementById('toggleTrailsButton');
const grid = document.getElementById('toggleGridButton');
const background = document.getElementById('backgroundColor');
const colorPicker = document.getElementById('colorPicker');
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
trails.addEventListener('click', toggleTrails);
grid.addEventListener('click', toggleGrid);
background.addEventListener('input', render);
colorPicker.addEventListener('input', updateColor);
reset.addEventListener('click', resetSimulation);
pause.addEventListener('click', pauseSimulation);
launch.addEventListener('click', launchObject);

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
const trail = [];
// Functions
function updateValues() {
    gravityValue.textContent = gravity.value;
    startVelocityValue.textContent = startVelocity.value;
    angleValue.textContent = angle.value;
    startHeightValue.textContent = startHeight.value;
    speedValue.textContent = speed.value;
    render();
}

function drawCannon(x, y, angle) {
    ctx.fillStyle = 'black';
    ctx.save();
    ctx.resetTransform();
    ctx.translate(x, y);
    ctx.rotate(-(angle * Math.PI) / 180);
    ctx.fillStyle = 'black';
    ctx.fillRect(1, -35, 75, 35); // cannon barrel
    ctx.restore();
}

function resetCanvas() {
    ctx.clearRect(0, 0, physicsCanvas.width, physicsCanvas.height);
}

function toggleGrid() {
    showGrid = !showGrid;
    render();
}

function drawGrid() {
    if (showGrid) {
        ctx.save();
        ctx.strokeStyle = '#e0e0e0';
        ctx.lineWidth = 1;
        for (let x = 0; x < physicsCanvas.width; x += 50) {
            ctx.beginPath();
            ctx.moveTo(x, 0);
            ctx.lineTo(x, physicsCanvas.height);
            ctx.stroke();
        }
        for (let y = 0; y < physicsCanvas.height; y += 50) {
            ctx.beginPath();
            ctx.moveTo(0, y);
            ctx.lineTo(physicsCanvas.width, y);
            ctx.stroke();
        }
        ctx.restore();
    }
}


function setBackgroundColor() {
    ctx.fillStyle = background.value;
    ctx.fillRect(0, 0, physicsCanvas.width, physicsCanvas.height);
}

function render() {
    resetCanvas();
    setBackgroundColor();
    drawGrid();
    drawCannon(0, physicsCanvas.height - startHeight.value, angle.value);
    drawTrails();
}


function launchObject() {
    simulationRunning = true;
    // start object at the center of top side of cannon barrel
    currentXvelocity = startVelocity.value * Math.cos((angle.value * Math.PI) / 180);
    currentYvelocity = startVelocity.value * Math.sin((angle.value * Math.PI) / 180);
    currentXposition = 75 * Math.cos((angle.value * Math.PI) / 180);
    currentYposition = physicsCanvas.height - startHeight.value - 75 * Math.sin((angle.value * Math.PI) / 180);
    trail.length = 0;
    render();
    requestAnimationFrame(updateSimulation);
}

function updateSimulation() {
    if (!simulationRunning || simulationPaused) return;

    // Update the position and velocity of the projectile
    currentXposition += currentXvelocity * (speed.value / 60);
    currentYposition -= currentYvelocity * (speed.value / 60);
    currentYvelocity -= gravity.value * (speed.value / 60);

    // Check for collision with the ground
    if (currentYposition >= physicsCanvas.height) {
        simulationRunning = false;
        return;
    }

    render();
    drawProjectile(currentXposition, currentYposition);
    if (showTrails) {
        trail.push({ x: currentXposition, y: currentYposition });
        if (trail.length > 200) trail.shift();   // cap it so it doesn't grow forever
    }
    requestAnimationFrame(updateSimulation);
}

function drawProjectile(x, y) {
    ctx.fillStyle = projectileColor;
    ctx.beginPath();
    ctx.arc(x, y, 25, 0, Math.PI * 2);
    ctx.fill();
}

function pauseSimulation() {
    simulationPaused = !simulationPaused;
    if (!simulationPaused) {
        requestAnimationFrame(updateSimulation);
    }
}

function resetSimulation() {
    simulationRunning = false;
    simulationPaused = false;
    currentXvelocity = 0;
    currentYvelocity = 0;
    currentXposition = 0;
    currentYposition = physicsCanvas.height - startHeight.value;
    trail.length = 0;
    render();
}

function updateColor() {
    projectileColor = colorPicker.value;
    render();
}

// show trials of the projectile
function toggleTrails() {
    showTrails = !showTrails;
}
function hexToRgb(hex) {
    const n = parseInt(hex.slice(1), 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function drawTrails() {
    if (!showTrails) return;
    const [r, g, b] = hexToRgb(projectileColor);
    ctx.lineWidth = 12;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    for (let i = 1; i < trail.length; i++) {
        const a = i / trail.length;      // 0 = oldest → 1 = newest
        ctx.strokeStyle = `rgba(${r},${g},${b},${a})`;
        ctx.beginPath();
        ctx.moveTo(trail[i-1].x, trail[i-1].y);
        ctx.lineTo(trail[i].x, trail[i].y);
        ctx.stroke();
    }
}