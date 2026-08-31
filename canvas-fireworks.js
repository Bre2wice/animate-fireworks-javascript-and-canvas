// canvas-fireworks.js

(() => {
  const canvas = document.getElementById("canvas-fireworks");
  const context = canvas.getContext("2d");

  const width = window.innerWidth;
  const height = window.innerHeight;

  canvas.width = width;
  canvas.height = height;

  const positions = {
    mouseX: 0,
    mouseY: 0,
    anchorX: 0,
    anchorY: 0,
  };

  const fireworks = [];
  const flecks = [];
  const flecks2 = [];
  const flecks3 = [];
  const numberOfFlecks = 25;

  const random = (min, max) => Math.random() * (max - min) + min;

  const getDistance = (x1, y1, x2, y2) => {
    const xDistance = x1 - x2;
    const yDistance = y1 - y2;
    return Math.sqrt(Math.pow(xDistance, 2) + Math.pow(yDistance, 2));
  };

  let mouseClicked = false;

  const drawAnchor = () => {
    positions.anchorX = width / 2;
    positions.anchorY = height * 0.9;

    context.save();
    context.translate(positions.anchorX, positions.anchorY);
    context.restore();
  };

  class Firework {
    constructor() {
      let fireworkLength = 3;

      const init = () => {
        this.x = positions.anchorX;
        this.y = positions.anchorY;
        this.target_x = positions.mouseX;
        this.target_y = positions.mouseY;

        this.distanceToTarget = getDistance(
          this.x,
          this.y,
          this.target_x,
          this.target_y,
        );
        this.distanceTraveled = 0;

        this.coordinates = [];
        this.angle = Math.atan2(
          this.target_y - positions.anchorY,
          this.target_x - positions.anchorX,
        );
        this.speed = 15;
        this.friction = 0.99;
        this.hue = random(0, 360);

        while (fireworkLength--) {
          this.coordinates.push([this.x, this.y]);
        }
      };

      this.draw = () => {
        context.beginPath();
        context.moveTo(
          this.coordinates[this.coordinates.length - 1][0],
          this.coordinates[this.coordinates.length - 1][1],
        );
        context.lineTo(this.x, this.y);

        context.strokeStyle = `hsl(${this.hue}, 100%, 50%)`;
        context.stroke();
      };

      this.update = (index) => {
        this.coordinates.pop();
        this.coordinates.unshift([this.x, this.y]);

        const vx = Math.cos(this.angle) * this.speed;
        const vy = Math.sin(this.angle) * this.speed;

        this.distanceTraveled = getDistance(
          positions.anchorX,
          positions.anchorY,
          this.x + vx,
          this.y + vy,
        );

        if (this.distanceTraveled >= this.distanceToTarget) {
          createParticles(this.target_x, this.target_y, this.hue);
          fireworks.splice(index, 1);
        } else {
          this.x += vx;
          this.y += vy;
        }
      };

      init();
    }
  }

  class Fleck {
    constructor(x, y, hue) {
      this.x = x;
      this.y = y;

      this.coordinates = [];
      let count = 5;

      while (count--) {
        this.coordinates.push([this.x, this.y]);
      }

      this.angle = random(0, Math.PI * 2);
      this.speed = random(1, 10);
      this.friction = 0.95;
      this.gravity = 1;
      this.hue = random(hue - 20, hue + 20);
      this.brightness = random(50, 80);
      this.alpha = 1;
      this.decay = random(0.015, 0.03);

      this.draw = () => {
        context.beginPath();
        context.moveTo(
          this.coordinates[this.coordinates.length - 1][0],
          this.coordinates[this.coordinates.length - 1][1],
        );
        context.lineTo(this.x, this.y);
        context.strokeStyle = `hsla(${this.hue}, 100%, ${this.brightness}%, ${this.alpha})`;
        context.stroke();
      };

      this.update = (index, array) => {
        this.coordinates.pop();
        this.coordinates.unshift([this.x, this.y]);

        this.speed *= this.friction;
        this.x += Math.cos(this.angle) * this.speed;
        this.y += Math.sin(this.angle) * this.speed + this.gravity;
        this.alpha -= this.decay;

        if (this.alpha <= this.decay) {
          array.splice(index, 1);
        }
      };
    }
  }

  const createParticles = (x, y, hue) => {
    let count = numberOfFlecks;
    while (count--) {
      flecks.push(new Fleck(x, y, hue));
      flecks2.push(new Fleck(x, y, hue));
      flecks3.push(new Fleck(x, y, hue));
    }
  };

  const attachEventListeners = () => {
    canvas.addEventListener("mousemove", (e) => {
      positions.mouseX = e.pageX;
      positions.mouseY = e.pageY;
    });

    canvas.addEventListener("mousedown", () => (mouseClicked = true));
    canvas.addEventListener("mouseup", () => (mouseClicked = false));
  };

  const loop = () => {
    requestAnimationFrame(loop);

    context.globalCompositeOperation = "destination-out";
    context.fillStyle = "rgba(0, 0, 0, 0.5)";
    context.fillRect(0, 0, width, height);
    context.globalCompositeOperation = "lighter";

    drawAnchor();

    if (mouseClicked) {
      fireworks.push(new Firework());
    }

    let i = fireworks.length;
    while (i--) {
      fireworks[i].draw();
      fireworks[i].update(i);
    }

    let j = flecks.length;
    while (j--) {
      flecks[j].draw();
      flecks[j].update(j, flecks);
    }

    let k = flecks2.length;
    while (k--) {
      flecks2[k].draw();
      flecks2[k].update(k, flecks2);
    }

    let l = flecks3.length;
    while (l--) {
      flecks3[l].draw();
      flecks3[l].update(l, flecks3);
    }
  };

  window.addEventListener("load", () => {
    attachEventListeners();
    loop();
  });
})();
