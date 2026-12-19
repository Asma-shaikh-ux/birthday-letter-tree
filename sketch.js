
let letters = [];
let foliage = [];
let confetti = [];

let openedLetter = -1;
let letterScroll = 0;

let treeX, treeY, treeScale;

// ========================================
// THE EIGHT LETTERS
// ========================================

const messages = [
  {
    title: "A Little Late, A Lot of Love",
    text: `Dear Ali <3,

Well, look at that. Your birthday has come and gone, and here I am, arriving fashionably late. I suppose some things simply refuse to follow a schedule.

But a birthday wish doesn't become any less sincere just because it arrives a little after the occasion. So, happy belated birthday!

I hope this new chapter brings you happiness, good health, unexpected adventures, plenty of reasons to laugh, and opportunities that take you closer to everything you want.

May there be more good days than difficult ones, more wonderful discoveries than disappointments, and enough memorable moments to make this year one worth looking back on.

After all, you deserve a rather lovely year ahead. ♡`
  },

  {
    title: "The Person Behind the Archive",
    text: `I suppose you might be wondering why someone would spend this much time putting together a little archive.

Well, I wanted to make something you might genuinely enjoy. Something with familiar references, little details, a few mysteries, and perhaps one or two questionable creative decisions.

I paid attention to the things you've mentioned along the way, the interests you've shared, and the little details that make your conversations distinctly yours.

I think there's something rather nice about remembering the small things people casually mention. Sometimes, those details tell you much more about someone than an entire introduction ever could.

Besides, an ordinary birthday message felt a little too ordinary for the occasion.`
  },

  {
    title: "An Interesting Person",
    text: `One thing I've come to appreciate is how interesting it is getting to know someone beyond the obvious.

Your curiosity, your particular sense of humour, your opinions, and the way you approach things are all little parts of what makes you you.

I genuinely admire people who have their own way of looking at the world. People who can be curious about something, have an opinion about everything, and somehow turn even the most random subject into an unexpectedly interesting discussion.

And I think you have quite a bit of that about you.

There's something refreshing about discovering how another person thinks, what catches their attention, and the little peculiarities that make them different from everyone else.

I hope you never lose those things. They're rather nice to have around. ♡`
  },

  {
    title: "Ordinary Days, Unordinary Conversations",
    text: `Somewhere along the way, our conversations became a rather enjoyable part of my routine.

The random discussions, unexpected jokes, shared interests, and occasionally questionable tangents have a way of making ordinary days a little less ordinary.

It's funny how you can start talking about one thing and somehow end up somewhere completely different. And somehow, those are often the conversations worth remembering.

I find myself genuinely enjoying hearing your thoughts, discovering another little thing about you, or simply seeing what completely unexpected topic comes up next.

I suppose not every memorable moment has to be particularly extraordinary. Sometimes, it's just a conversation that leaves you smiling a little longer than you expected.

And those are rather lovely moments to have.`
  },

  {
    title: "A Little Something About the Moon",
    text: `Speaking of things that are lovely in their own way, there's a particular line from one of my favourite dramas that I think is rather beautiful:

"I like the moon, but the moon doesn't know."

I've always found something strangely comforting about that thought.

I suppose some things are nice even when they're left unsaid. Not everything needs to be announced, explained, or given a particular name.

Sometimes, you can simply appreciate something quietly. A little detail, a passing moment, a familiar conversation, or someone who makes an ordinary day feel a little different.

And perhaps that's enough.

Anyway, I shall leave that thought here before this archive becomes unnecessarily philosophical.

Some mysteries are probably better left as mysteries. ♡`
  },

  {
    title: "Little Things That Stay",
    text: `Thank you for being yourself, for the conversations, the laughs, and for sharing little parts of your world with me.

I don't know if you realise it, but getting to know different people can sometimes remind you of things you didn't even realise you'd been missing.

Somewhere along the way, I've found myself enjoying little moments again, being curious about things, discovering new interests, and finding amusement in the most unexpected places.

I think that's one of the nicer things about meeting someone. Without necessarily trying, they can introduce you to different perspectives and make you see familiar things a little differently.

I appreciate that.

And I hope you know that the little things you share, even the ones you probably don't think twice about, can leave a rather nice impression.`
  },

  {
    title: "The Ongoing Investigation",
    text: `Now, before we get too sentimental, there is one particularly important matter that this archive has yet to resolve.

The legendary three-to-four-business-days reply schedule.

The investigation remains ongoing, and the Archivist has not ruled out further research.

(Just kidding, I already understand the reasoning behind this schedule, so don't worry :))

Jokes aside, I genuinely hope there are plenty more conversations ahead.

More interesting discoveries, ridiculous discussions, random recommendations, unexpected jokes, and perhaps a few more mysteries that neither of us sees coming.

I don't think every connection needs a particular name or a grand explanation. Sometimes it's simply nice to have someone you can exchange random thoughts with, share a laugh with, and learn something new from every now and then.

And I'd quite like that to continue.`
  },

  {
    title: "Until the Next Chapter",
    text: `As for what comes next, I suppose we'll leave that to time.

After all, not every interesting story needs to have its next chapter written in advance.

I don't know what this next year has planned for you, but I hope it brings you wonderful opportunities, new experiences, genuine happiness, and people who appreciate all the little things that make you who you are.

I'm glad our paths crossed, and I'm genuinely glad I've gotten to know you.

I hope you enjoyed this little birthday surprise as much as I enjoyed putting it together. The references, the effort, the details, and all the questionable amounts of time spent on this were intentional.

Until our next conversation (whenever that may be),

With warmth, appreciation, and a little something the Archivist will leave unexplained (hehe),

The Archivist ♡

(Also, I'm not a nerd nor a kid.)`
  }
];

// ========================================
// TREE AND LETTER POSITIONS
// ========================================

const letterPositions = [
  { x: -175, y: -390, angle: -0.12 },
  { x: -65,  y: -470, angle:  0.10 },
  { x: 75,   y: -465, angle: -0.10 },
  { x: 185,  y: -390, angle:  0.13 },
  { x: -215, y: -290, angle:  0.12 },
  { x: -75,  y: -315, angle: -0.12 },
  { x: 95,   y: -300, angle:  0.10 },
  { x: 220,  y: -275, angle: -0.13 }
];

function setup() {
  let canvas = createCanvas(windowWidth, windowHeight);
  canvas.parent("scene");

  calculateTree();
  createLetters();
  createFoliage();
}

function calculateTree() {
  treeX = width * 0.73;
  treeY = height * 0.98;

  treeScale = constrain(
    min(height / 850, width / 1050),
    0.48,
    1
  );

  if (width < 600) {
    treeX = width * 0.62;
    treeScale = constrain(height / 1050, 0.48, 0.70);
  }
}

function createLetters() {
  letters = letterPositions.map((p, i) => ({
    x: p.x,
    y: p.y,
    angle: p.angle,
    number: i + 1
  }));
}

// ========================================
// STATIC FOLIAGE GENERATION
// ========================================

function createFoliage() {
  foliage = [];

  randomSeed(42);

  for (let i = 0; i < 1000; i++) {
    let angle = random(TWO_PI);
    let radius = sqrt(random(1));

    foliage.push({
      x: cos(angle) * 230 * radius,
      y: sin(angle) * 165 * radius - 385,
      size: random(5, 13),
      shade: random(1),
      angle: random(-1, 1)
    });
  }
}

// ========================================
// MAIN DRAW
// ========================================

function draw() {
  drawBackground();
  drawLandscape();
  drawTree();
  drawLetters();

  if (openedLetter !== -1) {
    drawLetterWindow();
  }

  updateConfetti();
}

// ========================================
// BACKGROUND
// ========================================

function drawBackground() {
  for (let y = 0; y < height; y++) {
    let c = lerpColor(
      color(111, 177, 203),
      color(218, 225, 209),
      y / height
    );

    stroke(c);
    line(0, y, width, y);
  }

  noStroke();

  // Soft sunlight
  for (let i = 10; i > 0; i--) {
    fill(255, 238, 190, 5);
    circle(width * 0.17, height * 0.22, i * 42);
  }

  fill(255, 244, 207);
  circle(width * 0.17, height * 0.22, 43);

  drawCloud(width * 0.40, height * 0.20, 0.85);
  drawCloud(width * 0.80, height * 0.28, 1.1);
  drawCloud(width * 0.10, height * 0.40, 0.7);
}

function drawCloud(x, y, s) {
  push();

  translate(x, y);
  scale(s);

  noStroke();
  fill(255, 255, 255, 125);

  ellipse(0, 0, 100, 32);
  ellipse(-30, -10, 48, 40);
  ellipse(5, -18, 58, 48);
  ellipse(40, -7, 48, 35);

  pop();
}

// ========================================
// LANDSCAPE
// ========================================

function drawLandscape() {
  noStroke();

  fill(112, 157, 169);

  beginShape();
  vertex(0, height * 0.46);
  vertex(width * 0.16, height * 0.36);
  vertex(width * 0.35, height * 0.44);
  vertex(width * 0.57, height * 0.34);
  vertex(width * 0.78, height * 0.43);
  vertex(width, height * 0.37);
  vertex(width, height);
  vertex(0, height);
  endShape(CLOSE);

  fill(125, 169, 115);

  beginShape();
  vertex(0, height * 0.62);
  vertex(width * 0.22, height * 0.52);
  vertex(width * 0.45, height * 0.63);
  vertex(width * 0.72, height * 0.53);
  vertex(width, height * 0.64);
  vertex(width, height);
  vertex(0, height);
  endShape(CLOSE);

  fill(143, 177, 108);
  rect(0, height * 0.72, width, height * 0.28);

  // Static grass
  randomSeed(12);

  for (let i = 0; i < 250; i++) {
    let x = random(width);
    let y = random(height * 0.76, height);

    stroke(231, 229, 186, 110);
    strokeWeight(random(1, 2));

    line(
      x,
      y,
      x + random(-2, 2),
      y - random(4, 12)
    );
  }

  noStroke();
}

// ========================================
// TREE
// ========================================

function drawTree() {
  push();

  translate(treeX, treeY);
  scale(treeScale);

  drawRoots();
  drawTrunk();
  drawBranches();
  drawCanopy();
  drawBarkDetails();

  pop();
}

function drawRoots() {
  noStroke();

  fill(67, 49, 40);

  beginShape();
  vertex(-30, 0);
  bezierVertex(-70, -8, -110, 15, -145, 31);
  bezierVertex(-100, 20, -55, 26, -20, 12);
  endShape(CLOSE);

  beginShape();
  vertex(25, 0);
  bezierVertex(75, -5, 110, 15, 150, 32);
  bezierVertex(95, 17, 55, 27, 20, 12);
  endShape(CLOSE);

  fill(92, 61, 43);

  beginShape();
  vertex(-15, 4);
  bezierVertex(-45, 15, -60, 29, -80, 33);
  bezierVertex(-45, 30, -20, 18, -10, 10);
  endShape(CLOSE);
}

function drawTrunk() {
  noStroke();

  // Main trunk silhouette
  fill(76, 51, 40);

  beginShape();
  vertex(-34, 20);

  bezierVertex(-52, -80, -72, -210, -55, -330);
  bezierVertex(-50, -415, -18, -475, 5, -525);

  bezierVertex(0, -440, 28, -365, 25, -270);
  bezierVertex(20, -175, 43, -70, 43, 20);

  endShape(CLOSE);

  // Natural lighter side
  fill(115, 75, 49);

  beginShape();
  vertex(-25, 5);

  bezierVertex(-37, -105, -45, -235, -28, -350);
  bezierVertex(-18, -420, -5, -470, 5, -525);

  bezierVertex(2, -410, 8, -220, 23, 5);

  endShape(CLOSE);

  // Darker trunk centre
  fill(86, 57, 43);

  beginShape();
  vertex(-5, -20);
  bezierVertex(-10, -140, -22, -250, -8, -370);
  bezierVertex(-4, -430, 0, -480, 5, -525);
  bezierVertex(8, -390, 18, -180, 25, -20);
  endShape(CLOSE);
}

function drawBranches() {
  noFill();

  // Main branches
  stroke(75, 48, 38);
  strokeWeight(25);

  bezier(-12, -260, -90, -330, -145, -350, -220, -405);
  bezier(12, -300, 100, -350, 160, -365, 225, -415);
  bezier(-25, -370, -70, -425, -90, -475, -110, -515);
  bezier(10, -410, 60, -470, 90, -495, 125, -535);

  // Smaller branches
  strokeWeight(12);

  bezier(-120, -350, -155, -395, -185, -430, -205, -465);
  bezier(150, -365, 185, -405, 205, -435, 235, -465);
  bezier(-60, -425, -45, -465, -42, -500, -40, -540);
  bezier(65, -465, 80, -490, 100, -510, 115, -540);

  // Branch highlights
  stroke(125, 82, 53, 190);
  strokeWeight(5);

  bezier(-12, -260, -90, -330, -145, -350, -220, -405);
  bezier(12, -300, 100, -350, 160, -365, 225, -415);
  bezier(-25, -370, -70, -425, -90, -475, -110, -515);
  bezier(10, -410, 60, -470, 90, -495, 125, -535);

  noStroke();
}

function drawBarkDetails() {
  noFill();

  stroke(53, 39, 33, 170);
  strokeWeight(2);

  bezier(-29, -15, -24, -110, -48, -205, -37, -300);
  bezier(6, -20, 14, -130, -2, -240, 13, -355);
  bezier(30, -25, 20, -110, 39, -175, 25, -260);

  stroke(158, 110, 70, 110);
  strokeWeight(2);

  bezier(-40, -65, -46, -150, -32, -225, -43, -320);
  bezier(-10, -90, -2, -170, -14, -230, -4, -330);

  noStroke();
}

// ========================================
// CANOPY AND LEAVES
// ========================================

function drawCanopy() {
  noStroke();

  let clusters = [
    [-185, -380, 115],
    [-140, -445, 140],
    [-55, -475, 155],
    [45, -475, 160],
    [140, -445, 140],
    [195, -380, 115],
    [-220, -315, 100],
    [-115, -345, 145],
    [0, -370, 160],
    [135, -345, 145],
    [220, -315, 100]
  ];

  for (let c of clusters) {
    fill(43, 79, 51);
    ellipse(c[0], c[1], c[2], c[2] * 0.83);
  }

  // Individually placed leaves
  for (let leaf of foliage) {
    push();

    translate(leaf.x, leaf.y);
    rotate(leaf.angle);

    if (leaf.shade < 0.25) {
      fill(49, 91, 55);
    } else if (leaf.shade < 0.50) {
      fill(69, 112, 64);
    } else if (leaf.shade < 0.75) {
      fill(91, 133, 73);
    } else {
      fill(119, 148, 83);
    }

    ellipse(
      0,
      0,
      leaf.size * 1.8,
      leaf.size * 0.85
    );

    stroke(172, 183, 119, 90);
    strokeWeight(0.7);
    line(-leaf.size * 0.6, 0, leaf.size * 0.7, 0);

    pop();
  }

  noStroke();
}

// ========================================
// EIGHT LETTERS
// ========================================

function drawLetters() {
  for (let i = 0; i < letters.length; i++) {
    let l = letters[i];

    let x = treeX + l.x * treeScale;
    let y = treeY + l.y * treeScale;

    drawLetterLeaf(x, y, l.angle, i);
  }
}

function drawLetterLeaf(x, y, angle, index) {
  push();

  translate(x, y);
  rotate(angle);
  scale(treeScale);

  // Shadow
  noStroke();
  fill(25, 35, 25, 80);
  ellipse(3, 6, 59, 46);

  // Parchment
  fill(255, 246, 224);
  stroke(179, 137, 108);
  strokeWeight(1.5);

  rectMode(CENTER);
  rect(0, 0, 48, 39, 3);

  // Folded corner
  noStroke();
  fill(225, 192, 159);

  triangle(10, -19, 24, -19, 24, -5);

  stroke(177, 133, 102);
  strokeWeight(0.8);
  line(10, -19, 10, -5);
  line(10, -5, 24, -5);

  // Heart
  noStroke();
  fill(171, 87, 105);
  textAlign(CENTER, CENTER);
  textSize(15);
  text("♥", -3, -2);

  // Letter number
  fill(102, 70, 60);
  textSize(8);
  text(index + 1, 0, 14);

  pop();
}

// ========================================
// CONFETTI
// ========================================

function createConfetti() {
  let colors = [
    [255, 116, 145],
    [255, 199, 110],
    [119, 185, 153],
    [135, 164, 226],
    [205, 143, 196],
    [255, 236, 184],
    [255, 255, 255]
  ];

  // Each letter opening produces a new burst.
  for (let i = 0; i < 180; i++) {
    let originX = random(width * 0.2, width * 0.8);
    let originY = random(height * 0.25, height * 0.65);

    let angle = random(TWO_PI);
    let speed = random(3, 10);

    confetti.push({
      x: originX,
      y: originY,

      vx: cos(angle) * speed,
      vy: sin(angle) * speed - random(2, 6),

      gravity: random(0.09, 0.16),

      size: random(5, 11),

      rotation: random(TWO_PI),
      rotationSpeed: random(-0.16, 0.16),

      color: random(colors),

      life: 255,

      shape: random(["rect", "ellipse"])
    });
  }
}

function updateConfetti() {
  for (let i = confetti.length - 1; i >= 0; i--) {
    let p = confetti[i];

    p.x += p.vx;
    p.y += p.vy;

    p.vy += p.gravity;
    p.vx *= 0.99;

    p.rotation += p.rotationSpeed;
    p.life -= 2.1;

    push();

    translate(p.x, p.y);
    rotate(p.rotation);

    noStroke();

    fill(
      p.color[0],
      p.color[1],
      p.color[2],
      p.life
    );

    if (p.shape === "rect") {
      rectMode(CENTER);
      rect(0, 0, p.size, p.size * 0.65);
    } else {
      ellipse(0, 0, p.size, p.size * 0.75);
    }

    pop();

    if (p.life <= 0 || p.y > height + 30) {
      confetti.splice(i, 1);
    }
  }
}

// ========================================
// LETTER WINDOW
// ========================================

function getLetterBox() {
  let boxW = min(width * 0.88, 650);
  let boxH = min(height * 0.82, 590);

  return {
    x: (width - boxW) / 2,
    y: (height - boxH) / 2,
    w: boxW,
    h: boxH
  };
}

function drawLetterWindow() {
  // Dark overlay
  noStroke();
  fill(27, 35, 43, 175);
  rect(0, 0, width, height);

  let box = getLetterBox();

  // Main paper
  fill(255, 248, 231);
  stroke(211, 181, 151);
  strokeWeight(2);

  rect(box.x, box.y, box.w, box.h, 10);

  // Inner border
  noFill();
  stroke(224, 202, 177);
  strokeWeight(1);

  rect(
    box.x + 11,
    box.y + 11,
    box.w - 22,
    box.h - 22,
    6
  );

  noStroke();

  // Heart decoration
  fill(169, 89, 108);
  textAlign(CENTER, CENTER);
  textSize(24);
  text("♡", width / 2, box.y + 35);

  // Heading
  fill(104, 70, 68);
  textSize(width < 500 ? 16 : 19);

  text(
    messages[openedLetter].title,
    width / 2,
    box.y + 72
  );

  // Number
  fill(167, 120, 105);
  textSize(11);

  text(
    "LETTER " + (openedLetter + 1) + " OF 8",
    width / 2,
    box.y + 99
  );

  // Message area
  let textX = box.x + 30;
  let textY = box.y + 125;
  let textW = box.w - 60;
  let textH = box.h - 190;

  let fontSize = width < 500 ? 12 : 14;
  let lineHeight = width < 500 ? 18 : 22;

  textAlign(LEFT, TOP);
  textSize(fontSize);
  textLeading(lineHeight);

  let lines = wrapMessage(
    messages[openedLetter].text,
    textW
  );

  let maxScroll = max(
    0,
    lines.length * lineHeight - textH
  );

  letterScroll = constrain(letterScroll, 0, maxScroll);

  let currentY = textY - letterScroll;

  for (let line of lines) {
    if (
      currentY + lineHeight >= textY &&
      currentY <= textY + textH
    ) {
      fill(91, 74, 65);
      text(line, textX, currentY);
    }

    currentY += lineHeight;
  }

  // Footer
  fill(164, 110, 111);
  textAlign(CENTER, CENTER);
  textSize(11);

  if (maxScroll > 0) {
    text(
      "Scroll to continue reading ↓",
      width / 2,
      box.y + box.h - 43
    );
  } else {
    text(
      "A little something for you ♡",
      width / 2,
      box.y + box.h - 43
    );
  }

  text(
    "Click outside the letter to close ♡",
    width / 2,
    box.y + box.h - 23
  );
}

// ========================================
// TEXT WRAPPING
// ========================================

function wrapMessage(message, maxWidth) {
  let paragraphs = message.split("\n");
  let lines = [];

  let fontSize = width < 500 ? 12 : 14;

  textSize(fontSize);

  for (let paragraph of paragraphs) {
    if (paragraph.trim() === "") {
      lines.push("");
      continue;
    }

    let words = paragraph.split(/\s+/);
    let currentLine = "";

    for (let word of words) {
      let testLine = currentLine
        ? currentLine + " " + word
        : word;

      if (
        textWidth(testLine) > maxWidth &&
        currentLine !== ""
      ) {
        lines.push(currentLine);
        currentLine = word;
      } else {
        currentLine = testLine;
      }
    }

    if (currentLine) {
      lines.push(currentLine);
    }
  }

  return lines;
}

// ========================================
// CLICK INTERACTIONS
// ========================================

function mousePressed() {
  if (openedLetter !== -1) {
    let box = getLetterBox();

    let outside =
      mouseX < box.x ||
      mouseX > box.x + box.w ||
      mouseY < box.y ||
      mouseY > box.y + box.h;

    if (outside) {
      openedLetter = -1;
      letterScroll = 0;
    }

    return;
  }

  for (let i = 0; i < letters.length; i++) {
    let l = letters[i];

    let x = treeX + l.x * treeScale;
    let y = treeY + l.y * treeScale;

    if (
      dist(mouseX, mouseY, x, y) <
      34 * treeScale + 9
    ) {
      openedLetter = i;
      letterScroll = 0;

      createConfetti();

      return;
    }
  }
}

// ========================================
// SCROLLING
// ========================================

function mouseWheel(event) {
  if (openedLetter === -1) {
    return;
  }

  let box = getLetterBox();

  let textH = box.h - 190;
  let lineHeight = width < 500 ? 18 : 22;

  let lines = wrapMessage(
    messages[openedLetter].text,
    box.w - 60
  );

  let maxScroll = max(
    0,
    lines.length * lineHeight - textH
  );

  letterScroll += event.delta;
  letterScroll = constrain(letterScroll, 0, maxScroll);

  return false;
}

// ========================================
// RESIZING
// ========================================

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);

  calculateTree();
  createFoliage();

  letterScroll = 0;
}

