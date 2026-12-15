
let letters = [];
let flyingPetals = [];
let clouds = [];
let openedLetter = -1;

let treeX, treeY;
let sceneW, sceneH;

const messages = [
  {
    name: "1st Letter",
    message: "Your birthday may have passed, but the love and wishes haven't. I hope your year is filled with happiness, laughter and beautiful memories. You deserve all the good things coming your way. Happy belated birthday! ♡"
  },
  {
    name: "2nd Letter",
    message: "Another year, another reason to celebrate you! I hope you keep smiling, growing and making wonderful memories. Wishing you a beautiful year ahead. Sending lots of love! ♡"
  },
  {
    name: "3rd Letter",
    message: "Some people make life a little brighter just by being in it. You're one of those people. I hope this year brings you countless reasons to smile. Happy birthday! ♡"
  },
  {
    name: "4th Letter",
    message: "Here's to new adventures, unexpected happiness and dreams coming true. May this next chapter be your favourite one yet. So glad to have you in our lives! ♡"
  },
  {
    name: "5th Letter",
    message: "Even though this wish is a little late, it comes with so much love. Never forget how special you are to the people around you. Happy birthday and here's to a wonderful year ahead! ♡"
  }
];

function setup() {
  let canvas = createCanvas(windowWidth, windowHeight);
  canvas.parent("scene");

  sceneW = width;
  sceneH = height;

  treeX = width * 0.76;
  treeY = height * 0.85;

  for (let i = 0; i < 8; i++) {
    clouds.push({
      x: random(width),
      y: random(height * 0.08, height * 0.35),
      s: random(0.7, 1.5),
      speed: random(0.08, 0.25)
    });
  }

  for (let i = 0; i < 28; i++) {
    flyingPetals.push({
      x: random(width),
      y: random(height),
      speed: random(0.3, 1),
      size: random(4, 9),
      angle: random(TWO_PI)
    });
  }

  createLetters();
}

function createLetters() {
  letters = [
    { x: -125, y: -165, angle: -0.3 },
    { x: -35, y: -285, angle: 0.2 },
    { x: 100, y: -235, angle: -0.2 },
    { x: 185, y: -125, angle: 0.3 },
    { x: 30, y: -95, angle: -0.1 }
  ];
}

function draw() {
  drawSky();
  drawClouds();
  drawSun();
  drawMountains();
  drawValley();
  drawGrass();

  drawTree();

  drawFlyingPetals();
  drawLetterLeaves();

  if (openedLetter !== -1) {
    drawLetterWindow();
  }
}

function drawSky() {
  for (let y = 0; y < height; y++) {
    let c = lerpColor(
      color(34, 172, 235),
      color(177, 226, 246),
      y / height
    );
    stroke(c);
    line(0, y, width, y);
  }
  noStroke();
}

function drawClouds() {
  for (let c of clouds) {
    c.x += c.speed;

    if (c.x > width + 150) {
      c.x = -150;
    }

    push();
    translate(c.x, c.y + sin(frameCount * 0.01 + c.x) * 4);
    scale(c.s);

    noStroke();
    fill(255, 255, 255, 155);

    ellipse(0, 0, 100, 35);
    ellipse(-30, -12, 55, 45);
    ellipse(10, -20, 65, 55);
    ellipse(45, -8, 55, 40);

    pop();
  }
}

function drawSun() {
  noStroke();

  for (let i = 8; i > 0; i--) {
    fill(255, 247, 195, 8);
    circle(width * 0.17, height * 0.22, i * 35);
  }

  fill(255, 249, 218);
  circle(width * 0.17, height * 0.22, 45);
}

function drawMountains() {
  noStroke();

  fill(104, 165, 197);
  beginShape();
  vertex(0, height * 0.43);
  vertex(width * 0.12, height * 0.34);
  vertex(width * 0.28, height * 0.41);
  vertex(width * 0.43, height * 0.31);
  vertex(width * 0.59, height * 0.42);
  vertex(width * 0.76, height * 0.32);
  vertex(width, height * 0.43);
  vertex(width, height);
  vertex(0, height);
  endShape(CLOSE);

  fill(73, 135, 174);
  beginShape();
  vertex(0, height * 0.48);
  vertex(width * 0.19, height * 0.39);
  vertex(width * 0.36, height * 0.47);
  vertex(width * 0.56, height * 0.37);
  vertex(width * 0.77, height * 0.46);
  vertex(width, height * 0.38);
  vertex(width, height);
  vertex(0, height);
  endShape(CLOSE);
}

function drawValley() {
  noStroke();

  fill(154, 203, 116);
  beginShape();
  vertex(0, height * 0.52);
  vertex(width * 0.22, height * 0.48);
  vertex(width * 0.4, height * 0.55);
  vertex(width * 0.63, height * 0.49);
  vertex(width, height * 0.55);
  vertex(width, height);
  vertex(0, height);
  endShape(CLOSE);

  fill(125, 191, 102);
  beginShape();
  vertex(0, height * 0.68);
  vertex(width * 0.24, height * 0.57);
  vertex(width * 0.48, height * 0.64);
  vertex(width * 0.75, height * 0.55);
  vertex(width, height * 0.65);
  vertex(width, height);
  vertex(0, height);
  endShape(CLOSE);

  fill(174, 210, 120);
  beginShape();
  vertex(0, height * 0.78);
  vertex(width * 0.3, height * 0.65);
  vertex(width * 0.58, height * 0.74);
  vertex(width, height * 0.61);
  vertex(width, height);
  vertex(0, height);
  endShape(CLOSE);
}

function drawGrass() {
  randomSeed(12);

  for (let i = 0; i < 180; i++) {
    let x = random(width);
    let y = random(height * 0.7, height);

    stroke(255, 255, 220, 110);
    strokeWeight(random(1, 2));
    line(x, y, x + sin(frameCount * 0.02 + x) * 3, y - random(4, 10));
  }

  noStroke();
}

function drawTree() {
  let sway = sin(frameCount * 0.012) * 5;

  // Tree trunk
  push();
  translate(treeX, treeY);

  noStroke();
  fill(66, 48, 62);

  beginShape();
  vertex(-20, 30);
  bezierVertex(-45, -70, -80, -180, -55, -320);
  bezierVertex(-30, -280, -15, -190, 0, -120);
  bezierVertex(20, -210, 65, -260, 100, -300);
  bezierVertex(75, -200, 40, -100, 30, 30);
  endShape(CLOSE);

  // Branches
  stroke(69, 48, 67);
  strokeWeight(13);
  noFill();

  bezier(-10, -190, -100, -250, -150, -285, -185, -320);
  bezier(20, -205, 95, -280, 140, -270, 190, -300);
  bezier(-15, -260, -45, -325, -20, -355, -10, -390);

  // Blossoms
  push();
  translate(sway, 0);

  let blossomPositions = [
    [-175, -330], [-135, -360], [-90, -320],
    [-80, -390], [-25, -415], [20, -390],
    [75, -370], [120, -345], [170, -320],
    [200, -285], [65, -310], [-125, -285],
    [10, -330], [150, -400]
  ];

  for (let p of blossomPositions) {
    drawBlossomCluster(p[0], p[1]);
  }

  pop();
  pop();
}

function drawBlossomCluster(x, y) {
  push();
  translate(x, y + sin(frameCount * 0.025 + x) * 3);

  noStroke();

  for (let i = 0; i < 12; i++) {
    let a = TWO_PI * i / 12;
    let px = cos(a) * 25;
    let py = sin(a) * 20;

    fill(255, randomPink(), 220, 220);
    ellipse(px, py, 27, 22);
  }

  fill(255, 231, 167);
  circle(0, 0, 12);

  pop();
}

function randomPink() {
  return 160 + sin(frameCount * 0.01) * 20;
}

function drawFlyingPetals() {
  noStroke();

  for (let p of flyingPetals) {
    p.x += p.speed;
    p.y += sin(frameCount * 0.025 + p.angle) * 0.5;
    p.angle += 0.015;

    if (p.x > width + 10) {
      p.x = -10;
      p.y = random(height);
    }

    push();
    translate(p.x, p.y);
    rotate(p.angle);

    fill(255, 177, 205, 190);
    ellipse(0, 0, p.size * 1.5, p.size);

    pop();
  }
}

function drawLetterLeaves() {
  let sway = sin(frameCount * 0.025) * 4;

  for (let i = 0; i < letters.length; i++) {
    let l = letters[i];

    let x = treeX + l.x + sway;
    let y = treeY + l.y + sin(frameCount * 0.025 + i) * 3;

    drawLetterLeaf(x, y, l.angle, i);
  }
}

function drawLetterLeaf(x, y, angle, index) {
  push();
  translate(x, y);
  rotate(angle);

  // Soft shadow
  noStroke();
  fill(50, 45, 65, 45);
  ellipse(3, 5, 52, 38);

  // Paper leaf
  fill(255, 246, 222);
  stroke(185, 135, 124);
  strokeWeight(1.5);

  beginShape();
  vertex(-23, 0);
  bezierVertex(-10, -25, 16, -24, 27, 0);
  bezierVertex(12, 24, -10, 24, -23, 0);
  endShape(CLOSE);

  // Folded corner
  noStroke();
  fill(232, 192, 180);
  triangle(8, -10, 24, 0, 8, 10);

  // Little heart seal
  fill(190, 89, 113);
  textAlign(CENTER, CENTER);
  textSize(13);
  text("♥", -3, 0);

  // Small number
  fill(115, 75, 82);
  textSize(8);
  text(index + 1, 0, 15);

  pop();
}

function mousePressed() {
  if (openedLetter !== -1) {
    // Close the letter by clicking outside the paper or its close symbol
    if (
      mouseX < width * 0.25 ||
      mouseX > width * 0.75 ||
      mouseY < height * 0.25 ||
      mouseY > height * 0.78
    ) {
      openedLetter = -1;
    }
    return;
  }

  for (let i = 0; i < letters.length; i++) {
    let l = letters[i];

    let x = treeX + l.x;
    let y = treeY + l.y;

    if (dist(mouseX, mouseY, x, y) < 35) {
      openedLetter = i;
      return;
    }
  }
}

function drawLetterWindow() {
  // Dark translucent background
  noStroke();
  fill(28, 35, 65, 150);
  rect(0, 0, width, height);

  let boxW = min(width * 0.78, 520);
  let boxH = min(height * 0.62, 390);

  let x = width / 2 - boxW / 2;
  let y = height / 2 - boxH / 2;

  // Letter paper
  fill(255, 248, 231);
  stroke(218, 183, 157);
  strokeWeight(2);
  rect(x, y, boxW, boxH, 12);

  noStroke();
  fill(170, 92, 111);
  textAlign(CENTER, CENTER);
  textSize(24);
  text("♡", width / 2, y + 40);

  fill(103, 70, 72);
  textSize(19);
  text(messages[openedLetter].name, width / 2, y + 85);

  fill(111, 94, 82);
  textSize(15);

  text(
    messages[openedLetter].message,
    x + 35,
    y + 120,
    boxW - 70,
    boxH - 175
  );

  fill(173, 111, 121);
  textSize(13);
  text("Click outside the letter to close ♡", width / 2, y + boxH - 30);
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);

  treeX = width * 0.76;
  treeY = height * 0.85;
}
