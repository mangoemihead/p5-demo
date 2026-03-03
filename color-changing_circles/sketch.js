let myColors=[]

//declaring i as a global variable so it can exist anywhere in the sketch
let i = 0;
function setup() {
  createCanvas(400, 400);
}

function draw() {
  background(0);
  let n=10;
  //stating that i is equal to 0, saying that if i is less than 9 ellipses another ellipse will be drawn. Range is 0-8.
  for (i = 0; i < n; i++) {
  //takes the range of i (0-8) and converts it to a number between 20 and width-20
    let x= map(i,0,8,20,width-20);
    let r = random(255);
    let g = random(255);
    let b = random(255);
    fill(r, g, b);
    ellipse(x, height / 2, 40, 40);
  }
}
