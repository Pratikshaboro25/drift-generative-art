// Drift: thousands of particles flowing through a Perlin-noise field.
// The field slowly changes over time, and the mouse bends it like a current.

const PALETTES = [
  { name: 'Aurora',        bg: [8, 10, 22],   cols: ['#7CF2C8', '#5BC0EB', '#C77DFF', '#E0AAFF', '#F1F7FF'] },
  { name: 'Ocean',         bg: [6, 18, 28],   cols: ['#2EC4B6', '#CBF3F0', '#3A86FF', '#90E0EF', '#FFFFFF'] },
  { name: 'Ember',         bg: [20, 8, 6],    cols: ['#FFB703', '#FB8500', '#E63946', '#FFD6A5', '#F1FAEE'] },
  { name: 'Forest',        bg: [8, 18, 12],   cols: ['#95D5B2', '#52B788', '#D8F3DC', '#B7E4C7', '#F4E3B2'] },
];

let particles = [];
let pal = 0;
let paused = false;
let zoff = 0;               // time axis of the noise field
const SCALE = 0.0022;       // how zoomed-in the noise is (smaller = smoother, wider swirls)
const SPEED = 1.6;

class Particle {
  constructor() { this.reset(true); }

  reset(anywhere) {
    this.pos = createVector(random(width), random(height));
    this.prev = this.pos.copy();
    this.vel = createVector(0, 0);
    this.life = anywhere ? random(80, 400) : random(150, 400);
    this.col = color(random(PALETTES[pal].cols));
    this.w = random(0.6, 1.8);
  }

  update() {
    // 1. The flow field: noise -> angle -> direction to move in
    const angle = noise(this.pos.x * SCALE, this.pos.y * SCALE, zoff) * TAU * 2;
    const force = p5.Vector.fromAngle(angle).mult(0.25);

    // 2. The mouse: pulls particles in, or pushes them away while pressed
    const m = createVector(mouseX, mouseY);
    const d = p5.Vector.dist(m, this.pos);
    if (d < 220 && (mouseX || mouseY)) {
      const pull = p5.Vector.sub(m, this.pos).setMag(map(d, 0, 220, 0.9, 0));
      force.add(mouseIsPressed ? pull.mult(-2.2) : pull.mult(0.6));
    }

    this.vel.add(force).limit(SPEED * (mouseIsPressed ? 2 : 1));
    this.prev.set(this.pos);
    this.pos.add(this.vel);
    this.life--;

    // Respawn when off-screen or old
    if (this.life < 0 || this.pos.x < 0 || this.pos.x > width || this.pos.y < 0 || this.pos.y > height) {
      this.reset(false);
    }
  }

  draw() {
    this.col.setAlpha(map(this.life, 0, 400, 40, 210, true));
    stroke(this.col);
    strokeWeight(this.w);
    line(this.prev.x, this.prev.y, this.pos.x, this.pos.y);
  }
}

function setup() {
  createCanvas(windowWidth, windowHeight);
  pixelDensity(Math.min(2, window.devicePixelRatio || 1));
  noiseDetail(4, 0.5);
  makeParticles();
  clearCanvas();
}

function makeParticles() {
  // Scale the count with screen size so phones stay smooth
  const n = constrain(floor((width * height) / 450), 600, 3500);
  particles = Array.from({ length: n }, () => new Particle());
}

function clearCanvas() { background(...PALETTES[pal].bg); }

function draw() {
  if (paused) return;
  // A see-through layer each frame makes long, fading trails
  noStroke();
  fill(...PALETTES[pal].bg, 14);
  rect(0, 0, width, height);

  for (const p of particles) { p.update(); p.draw(); }
  zoff += 0.0016;
}

function setPalette(i) {
  pal = (i + PALETTES.length) % PALETTES.length;
  particles.forEach(p => p.col = color(random(PALETTES[pal].cols)));
  document.getElementById('pal').textContent = PALETTES[pal].name;
}

function mouseClicked() { setPalette(pal + 1); }

function keyPressed() {
  if (key >= '1' && key <= '4') setPalette(+key - 1);
  else if (key === ' ') paused = !paused;
  else if (key === 'c' || key === 'C') clearCanvas();
  else if (key === 's' || key === 'S') saveCanvas('drift-' + PALETTES[pal].name.toLowerCase().replace(' ', '-'), 'png');
  else if (key === 'h' || key === 'H') document.getElementById('hud').classList.toggle('hide');
  if (key === ' ') return false;  // stop the page from scrolling
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  makeParticles();
  clearCanvas();
}
