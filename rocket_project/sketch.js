/*
* Project 1 Internet Art
* Emi Lodge
* Jan 2026
* A rocket that moves from bottom to top with a darkening sky and stars appear
*/

let rocketY = 700;
let night = false;

function setup() {
  createCanvas(600, 600);
}

function drawRocket(x, y) {

  // Rocket Body
  stroke(0);
  fill(180);
  rectMode(CENTER);
  rect(x, y, 60, 200, 5);

  stroke(0);
  fill(75);
  ellipseMode(CENTER);
  ellipse(x, y, 35, 35);

  // Nose
  fill(170, 0, 0); // red tip
  triangle(x - 30, y - 100, x + 30, y - 100, x, y - 140);

  // Left tail
  stroke(0);
  fill(170, 0, 0);
  triangle(
    x - 30,
    y + 40, 
    x - 30,
    y + 100, 
    x - 60,
    y + 120 
  );

  // Right tail
  stroke(0);
  fill(170, 0, 0);
  triangle(
    x + 30,
    y + 40, 
    x + 30,
    y + 100,
    x + 60,
    y + 120 
  );

  // Outer flame
  noStroke();
  fill(240, 150, 0);
  triangle(x - 15, y + 100, x + 15, y + 100, x, y + 160);

  // Inner flame
  noStroke();
  fill(220, 185, 0);
  triangle(x - 7, y + 100, x + 7, y + 100, x, y + 140);
}

function draw() {
  // Map planeY to RGB and plane will move with sky change
  let r = map(rocketY, 150, 600, 20, 130);
  let g = map(rocketY, 150, 600, 20, 206);
  let b = map(rocketY, 150, 600, 60, 230);

  background(r, g, b);

  //Creates stars when the sky gets dark
  if (r < 50) {
    if (g < 60) {
      if (b < 90) {
        noStroke(0);
        fill(255);
        for (let star = 0; star < 80; star = star + 1) {
          ellipse(random(width), random(height), random(1, 4));
        }
      }
    }
  }
  drawRocket(300, rocketY);
  rocketY = rocketY - 1.75;
  if (rocketY < -180) {
    rocketY = 700;
    night = true;
  }

  if (rocketY < 400) {
    night = false;
  }
}
