function setup() {
  createCanvas(400, 400);
}

function draw() {
  background(95, 95, 220);

  landscape();

  noStroke();
}

function landscape() {
  stroke(0);
  fill(100, 180, 120);
  rect(0, 300, 399, 100); //grass

  stroke(0);
  fill(220, 200, 155);
  ellipse(100, 80, 60, 60); //moon

  stroke(0);
  fill(220, 100, 180);
  triangle(70, 300, 170, 150, 280, 300); //leftmountain

  stroke(0);
  fill(220, 100, 180);
  triangle(190, 300, 280, 100, 400, 300); //rightmountain

  stroke(0);
  fill(225, 225);
  triangle(142, 191, 170, 150, 199, 190); //leftsnow

  stroke(0);
  fill(225, 225);
  triangle(258, 150, 280, 100, 310, 150); //rightsnow

  stroke(0);
  fill(50, 50, 150);
  rect(120, 270, 30, 30); //housebase

  stroke(0);
  fill(200, 200, 170);
  triangle(110, 270, 136, 250, 160, 270); //houseroof

  noStroke();
  fill(0);
  rect(132, 290, 7, 10); //housedoor
}
