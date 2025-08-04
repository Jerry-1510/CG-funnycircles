function Circle(x, y, radius, dx, dy, color) {
  this.x = x;
  this.y = y;
  this.radius = radius;
  this.dx = dx;
  this.dy = dy;
  this.color = color;

  this.draw = function (ctx) {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, 2 * Math.PI);
    ctx.fillStyle = this.color;
    ctx.fill();
  };

  this.update = function (canvasWidth, canvasHeight) {
    if (this.x + this.radius > canvasWidth || this.x - this.radius < 0) {
      this.dx *= -1;
    }
    if (this.y + this.radius > canvasHeight || this.y - this.radius < 0) {
      this.dy *= -1;
    }
    this.x += this.dx;
    this.y += this.dy;
  };
}

function getRandomHex() {
  return Math.floor(Math.random() * 256);
}

function getRandomColor() {
  return `rgb(${getRandomHex()},${getRandomHex()},${getRandomHex()})`;
}

const canvas = document.getElementById("myCanvas");
const ctx = canvas.getContext("2d");
const width = canvas.width;
const height = canvas.height;

const circles = [];

function createCircles() {
  for (let i = 0; i < 30; i++) {
    const radius = Math.floor(Math.random() * 30) + 10;
    const x = Math.random() * (width - 2 * radius) + radius;
    const y = Math.random() * (height - 2 * radius) + radius;
    const dx = (Math.random() - 0.5) * 4;
    const dy = (Math.random() - 0.5) * 4;
    const color = getRandomColor();
    const circle = new Circle(x, y, radius, dx, dy, color);
    circles.push(circle);
  }
}

function animate() {
  ctx.clearRect(0, 0, width, height);
  for (let circle of circles) {
    circle.update(width, height);
    circle.draw(ctx);
  }
  requestAnimationFrame(animate);
}

createCircles();
animate();
