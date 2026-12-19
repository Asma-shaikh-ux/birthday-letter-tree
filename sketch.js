
let letters = [];
let foliage = [];
let gardenFlowers = [];
let confetti = [];

let openedLetter = -1;
let letterScroll = 0;

let treeX, treeY, treeScale;

// ========================================
// EIGHT BIRTHDAY LETTERS
// ========================================

const messages = [
  {
    title: "A Little Late, A Lot of Love",
    text: `Dear Ali <3,

Well, look at that. Your birthday has come and gone, and here I am, arriving a little late. But I suppose a sincere wish is still worth sending, even if it misses the actual date.

So, happy belated birthday!

I hope this year brings you happiness, good health, exciting opportunities, unexpected adventures, and plenty of reasons to laugh. I hope you get to experience things that make you feel fulfilled, discover things that genuinely interest you, and accomplish everything you've been quietly working towards.

May there be more good days than difficult ones, more moments worth remembering than forgetting, and people around you who appreciate you for exactly who you are.

You deserve a lovely year ahead. And I genuinely hope it turns out to be one. ♡ (naya saal to aagya waise bhi)`
  },

  {
    title: "The Little Things That Make You You",
    text: `I think one of the nicest things about getting to know someone is gradually discovering the person beyond the first impression.

Your curiosity, your particular sense of humour, your opinions, and the way you approach things are all little parts of what make you who you are.

I genuinely admire people who have their own way of looking at the world. People who are curious, who have interests of their own, who aren't afraid to have opinions, and who can somehow make even the most random subject interesting.

And I think you have quite a bit of that about you.

There's something refreshing about the way you can be interested in something, share a thought, or look at a situation from an angle I might not have considered.

I hope you never lose that curiosity or the individuality that comes with it. They're qualities worth holding on to.

And, for what it's worth, they're things I've come to appreciate about you. ♡`
  },

  {
    title: "A Mind of Your Own",
    text: `There's something rather admirable about people who are comfortable being themselves.

The way they think, the things they enjoy, their sense of humour, their interests, and even their little peculiarities.

I like that you have your own interests and perspectives. I like hearing about the things that catch your attention, the things you're passionate about, and even the things you have very strong opinions about.

It's interesting discovering how someone else's mind works. What they notice, what makes them laugh, what they find fascinating, and how they see the world.

I don't think people always realise how much their little habits and ways of thinking contribute to their personality.

But I notice those things, and I think they're lovely.

So, keep being unapologetically yourself. The world could use more people who don't feel the need to be a copy of everyone else. ♡`
  },

  {
    title: "Conversations I Look Forward To",
    text: `Somewhere along the way, talking to you became something I genuinely look forward to.

It's funny how a conversation can begin with one subject and somehow end up somewhere completely unrelated.

The random discussions, unexpected jokes, shared interests, and occasionally questionable tangents have a way of making ordinary days a little more enjoyable.

I enjoy hearing your thoughts, learning about the things you like, and discovering another little detail about how you see things.

Sometimes it's not even about what we're talking about. It's simply the ease of having a conversation, being able to laugh about something ridiculous, or finding ourselves discussing something neither of us initially intended to bring up.

I think those little interactions can mean more than people realise.

And I hope there are plenty more of them.

Because, honestly, some conversations are just nice to have. And yours happen to be among them. ♡`
  },

  {
    title: "A Little Something About the Moon",
    text: `There's a particular line from one of my favourite dramas that I've always found rather beautiful:

"I like the moon, but the moon doesn't know."

I've always liked the thought behind it.

I suppose there's something quite nice about appreciating something without necessarily needing it to know, acknowledge, or return that appreciation.

Not everything needs to be announced or explained. Sometimes you can simply enjoy someone's presence, appreciate the little things about them, and be happy that you got to know them.

I think there's a certain sincerity in that kind of appreciation.

And perhaps that's all I'll say about it.

Some thoughts are quite nice when they're simply left as they are. ♡`
  },

  {
    title: "Thank You for the Little Things",
    text: `Thank you for being yourself, for the conversations, the laughs, and for sharing little parts of your world with me.

You might not realise it, but getting to know someone can sometimes bring back an appreciation for little things you didn't even realise you had been missing.

Somewhere along the way, I've found myself enjoying small moments again, being curious about things, discovering new interests, and finding amusement in the most unexpected places.

I've enjoyed learning about the things you like, hearing your opinions, and seeing familiar subjects from a different perspective.

I think that's one of the nicest things about meeting someone. Without necessarily trying, they can introduce you to different ways of thinking and remind you that there's always something new to discover.

So, thank you for that.

You may consider some of these things ordinary, but I don't think you always realise the impression you leave through the little things you share.

♡`
  },

  {
    title: "The Three-to-Four-Business-Days Phenomenon",
    text: `Now, before this becomes excessively sentimental, I think it's important to acknowledge one of the more distinctive aspects of our conversations.

The legendary three-to-four-business-days reply schedule.

A truly remarkable communication arrangement. One that requires patience, understanding, and occasionally remembering what the original conversation was about.

Just kidding. I understand your relationship with messaging apps by now, so no complaints here. :))

Jokes aside, I genuinely hope there are plenty more conversations ahead.

More interesting discussions, ridiculous jokes, random recommendations, shared interests, unexpected tangents, and all the little things that make talking enjoyable.

I don't think every connection needs a particular name or a grand explanation. Sometimes it's simply nice to have someone whose thoughts you enjoy hearing and whose company you appreciate.

And I'd quite like to keep having that.

Even if I occasionally have to wait three to four business days. ♡`
  },

  {
    title: "Until We Talk Again",
    text: `As for what comes next, I suppose we'll just let things happen naturally.

I don't know what this next year has planned for you, but I hope it brings you wonderful opportunities, new experiences, genuine happiness, and plenty of reasons to be proud of yourself.

I hope you keep finding things that excite your curiosity, keep exploring your interests, keep making those jokes, and keep being the person you are.

I'm glad our paths crossed, and I'm genuinely glad I've gotten to know you, even if i go back to the past knowing everything i know about you now, i'd still choose to know you all over again.

I hope you enjoyed this little late birthday surprise. I put thought into it because I wanted to make something that felt a little more personal than an ordinary birthday wish. Every detail was intentional, and I hope that comes through.

Thank you for the conversations, the laughs, and for unknowingly making certain ordinary days a little nicer.

I look forward to hearing from you again, whenever that may be.

Until then, take care of yourself, and have a wonderful year ahead.

With warmth, affection, and a little more appreciation than I'll probably admit out loud,

Someone who is rather glad to know you ♡

(Also, I'm not a nerd nor a kid. Alsoooo lmk if i said anything wrong or smth that wasnt meant to be said.)`
  }
];

// ========================================
// LETTER POSITIONS
// ========================================

const letterPositions = [
  { x: -260, y: -390, angle: -0.10 },
  { x: -145, y: -490, angle:  0.08 },
  { x: -15,  y: -530, angle: -0.06 },
  { x: 125,  y: -500, angle:  0.10 },
  { x: 255,  y: -395, angle:  0.12 },
  { x: -250, y: -265, angle:  0.08 },
  { x: -75,  y: -340, angle: -0.10 },
  { x: 175,  y: -300, angle:  0.09 }
];

// ========================================
// SETUP
// ========================================

function setup() {
  let canvas = createCanvas(windowWidth, windowHeight);
  canvas.parent("scene");

  calculateTree();
  createLetters();
  createFoliage();
  createGardenFlowers();

  textFont("Georgia");
}

function calculateTree() {
  treeX = width * 0.55;
  treeY = height * 1.02;

  treeScale = constrain(
    min(height / 720, width / 900),
    0.75,
    1.55
  );

  if (width < 600) {
    treeX = width * 0.52;
    treeY = height * 1.01;

    treeScale = constrain(
      min(height / 850, width / 480),
      0.58,
      0.95
    );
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
// STATIC FOLIAGE
// ========================================

function createFoliage() {
  foliage = [];

  randomSeed(42);

  for (let i = 0; i < 1500; i++) {
    let angle = random(TWO_PI);
    let radius = sqrt(random(1));

    foliage.push({
      x: cos(angle) * 285 * radius,
      y: sin(angle) * 195 * radius - 405,
      size: random(6, 15),
      shade: random(1),
      angle: random(-1, 1)
    });
  }
}

// ========================================
// STATIC FLOWERS
// ========================================

function createGardenFlowers() {
  gardenFlowers = [];

  randomSeed(87);

  for (let i = 0; i < 230; i++) {
    gardenFlowers.push({
      x: random(width),
      y: random(height * 0.72, height * 0.99),
      size: random(5, 13),
      petals: floor(random(5, 8)),
      shade: floor(random(6)),
      stem: random(12, 23)
    });
  }
}

// ========================================
// MAIN DRAW
// ========================================

function draw() {
  drawBackground();
  drawLandscape();

  drawGardenTrees();
  drawFlowerBushes();

  drawTree();
  drawLetters();

  drawFlowerGarden();

  if (openedLetter !== -1) {
    drawLetterWindow();
  }

  updateConfetti();
}

// ========================================
// BACKGROUND
// ========================================

function drawBackground() {
  for (let y = 0; y < height; y += 2) {
    let c = lerpColor(
      color(123, 183, 205),
      color(225, 229, 207),
      y / height
    );

    stroke(c);
    line(0, y, width, y);
  }

  noStroke();

  // Sunlight
  for (let i = 10; i > 0; i--) {
    fill(255, 238, 190, 5);
    circle(width * 0.16, height * 0.19, i * 42);
  }

  fill(255, 244, 207);
  circle(width * 0.16, height * 0.19, 45);

  drawCloud(width * 0.38, height * 0.19, 0.85);
  drawCloud(width * 0.78, height * 0.27, 1.1);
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

  fill(111, 155, 165);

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

  fill(123, 168, 111);

  beginShape();
  vertex(0, height * 0.62);
  vertex(width * 0.22, height * 0.52);
  vertex(width * 0.45, height * 0.63);
  vertex(width * 0.72, height * 0.53);
  vertex(width, height * 0.64);
  vertex(width, height);
  vertex(0, height);
  endShape(CLOSE);

  fill(135, 173, 108);
  rect(0, height * 0.72, width, height * 0.28);

  // Distant garden grass
  randomSeed(12);

  for (let i = 0; i < 350; i++) {
    let x = random(width);
    let y = random(height * 0.75, height);

    stroke(231, 229, 186, 120);
    strokeWeight(random(1, 2));

    line(
      x,
      y,
      x + random(-2, 2),
      y - random(4, 13)
    );
  }

  noStroke();
}

// ========================================
// BACKGROUND TREES
// ========================================

function drawGardenTrees() {
  drawSmallTree(width * 0.10, height * 0.78, 0.85);
  drawSmallTree(width * 0.29, height * 0.74, 0.62);
  drawSmallTree(width * 0.83, height * 0.76, 0.76);
  drawSmallTree(width * 0.97, height * 0.81, 0.58);
}

function drawSmallTree(x, y, s) {
  push();

  translate(x, y);
  scale(s);

  // Trunk
  noStroke();
  fill(91, 59, 40);

  beginShape();
  vertex(-14, 0);
  bezierVertex(-10, -55, -19, -115, -4, -180);
  bezierVertex(7, -125, 12, -65, 15, 0);
  endShape(CLOSE);

  // Branches
  stroke(91, 58, 39);
  strokeWeight(10);

  line(0, -90, -48, -145);
  line(3, -110, 52, -155);
  line(0, -135, -8, -185);

  noStroke();

  // Canopy
  fill(47, 91, 55);
  ellipse(0, -190, 145, 120);
  ellipse(-48, -157, 100, 90);
  ellipse(48, -160, 105, 95);
  ellipse(-25, -230, 100, 85);
  ellipse(32, -225, 95, 88);

  fill(76, 125, 69);
  ellipse(-22, -185, 75, 68);
  ellipse(35, -175, 76, 70);
  ellipse(0, -230, 75, 60);

  fill(144, 172, 101, 130);
  ellipse(-35, -205, 23, 13);
  ellipse(27, -230, 20, 12);
  ellipse(48, -172, 18, 12);

  pop();
}

// ========================================
// FLOWERING BUSHES
// ========================================

function drawFlowerBushes() {
  let bushes = [
    [width * 0.05, height * 0.84, 1],
    [width * 0.25, height * 0.88, 0.8],
    [width * 0.83, height * 0.86, 1],
    [width * 0.97, height * 0.88, 0.85]
  ];

  for (let b of bushes) {
    push();

    translate(b[0], b[1]);
    scale(b[2]);

    noStroke();

    fill(51, 105, 58);
    ellipse(0, 0, 110, 65);
    ellipse(-35, -14, 65, 65);
    ellipse(30, -18, 75, 65);

    fill(255, 211, 218);
    for (let i = 0; i < 8; i++) {
      let a = TWO_PI * i / 8;
      circle(cos(a) * 28, -20 + sin(a) * 20, 12);
    }

    fill(239, 185, 94);
    circle(0, -20, 12);

    pop();
  }
}

// ========================================
// MAIN TREE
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
  vertex(-30, 20);
  bezierVertex(-70, 0, -110, 15, -155, 34);
  bezierVertex(-100, 25, -55, 30, -20, 15);
  endShape(CLOSE);

  beginShape();
  vertex(25, 15);
  bezierVertex(75, -5, 110, 15, 160, 34);
  bezierVertex(95, 20, 55, 30, 20, 15);
  endShape(CLOSE);

  fill(92, 61, 43);

  beginShape();
  vertex(-15, 8);
  bezierVertex(-45, 15, -60, 29, -85, 38);
  bezierVertex(-45, 30, -20, 18, -10, 10);
  endShape(CLOSE);
}

function drawTrunk() {
  noStroke();

  fill(76, 51, 40);

  beginShape();
  vertex(-42, 25);

  bezierVertex(-65, -80, -80, -220, -60, -350);
  bezierVertex(-55, -440, -18, -505, 5, -555);

  bezierVertex(0, -460, 35, -370, 30, -270);
  bezierVertex(20, -175, 48, -70, 45, 25);

  endShape(CLOSE);

  // Lighter side
  fill(115, 75, 49);

  beginShape();
  vertex(-30, 5);

  bezierVertex(-42, -105, -50, -245, -30, -365);
  bezierVertex(-18, -440, -5, -500, 5, -555);

  bezierVertex(2, -410, 12, -220, 25, 5);

  endShape(CLOSE);

  // Dark centre
  fill(86, 57, 43);

  beginShape();
  vertex(-5, -20);
  bezierVertex(-10, -140, -22, -250, -8, -390);
  bezierVertex(-4, -460, 0, -510, 5, -555);
  bezierVertex(8, -390, 18, -180, 25, -20);
  endShape(CLOSE);
}

function drawBranches() {
  noFill();

  stroke(75, 48, 38);
  strokeWeight(29);

  bezier(-12, -260, -100, -330, -175, -350, -270, -420);
  bezier(12, -300, 110, -350, 175, -370, 275, -425);
  bezier(-25, -390, -80, -445, -100, -495, -125, -545);
  bezier(10, -430, 70, -485, 100, -510, 145, -555);

  strokeWeight(14);

  bezier(-140, -365, -180, -410, -220, -445, -240, -485);
  bezier(160, -380, 205, -420, 240, -455, 265, -490);
  bezier(-65, -440, -45, -490, -42, -520, -40, -560);
  bezier(75, -480, 95, -515, 115, -535, 130, -565);

  stroke(125, 82, 53, 190);
  strokeWeight(5);

  bezier(-12, -260, -100, -330, -175, -350, -270, -420);
  bezier(12, -300, 110, -350, 175, -370, 275, -425);
  bezier(-25, -390, -80, -445, -100, -495, -125, -545);
  bezier(10, -430, 70, -485, 100, -510, 145, -555);

  noStroke();
}

function drawBarkDetails() {
  noFill();

  stroke(53, 39, 33, 170);
  strokeWeight(2);

  bezier(-35, -15, -25, -120, -48, -220, -37, -330);
  bezier(6, -20, 14, -140, -2, -260, 13, -380);
  bezier(30, -25, 20, -110, 39, -190, 25, -290);

  stroke(158, 110, 70, 110);
  strokeWeight(2);

  bezier(-45, -65, -46, -160, -32, -250, -43, -350);
  bezier(-10, -90, -2, -170, -14, -270, -4, -360);

  noStroke();
}

// ========================================
// TREE CANOPY
// ========================================

function drawCanopy() {
  noStroke();

  let clusters = [
    [-225, -390, 135],
    [-170, -475, 155],
    [-75, -510, 170],
    [45, -510, 175],
    [165, -470, 155],
    [225, -390, 135],
    [-255, -315, 115],
    [-135, -360, 155],
    [0, -390, 175],
    [145, -355, 155],
    [255, -315, 115]
  ];

  for (let c of clusters) {
    fill(43, 79, 51);
    ellipse(c[0], c[1], c[2], c[2] * 0.83);
  }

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
// EIGHT LARGE LETTERS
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
  fill(25, 35, 25, 90);
  ellipse(4, 8, 88, 75);

  // Paper
  fill(255, 247, 226);
  stroke(165, 119, 91);
  strokeWeight(2);

  rectMode(CENTER);
  rect(0, 0, 78, 66, 7);

  // Folded corner
  noStroke();
  fill(224, 188, 151);

  triangle(18, -33, 39, -33, 39, -12);

  stroke(165, 119, 91);
  strokeWeight(1.2);
  line(18, -33, 18, -12);
  line(18, -12, 39, -12);

  // Heart
  noStroke();
  fill(174, 75, 99);

  textAlign(CENTER, CENTER);
  textSize(23);
  text("♥", -4, -7);

  // Number
  fill(75, 48, 43);
  textSize(17);
  textStyle(BOLD);
  text(index + 1, 0, 20);

  textStyle(NORMAL);

  pop();
}

// ========================================
// FLOWER GARDEN
// ========================================

function drawFlowerGarden() {
  let flowerColors = [
    [255, 215, 220],
    [255, 239, 174],
    [220, 190, 231],
    [255, 255, 239],
    [238, 156, 174],
    [245, 177, 115]
  ];

  noStroke();

  for (let flower of gardenFlowers) {
    push();

    translate(flower.x, flower.y);

    // Stem
    stroke(63, 112, 64, 180);
    strokeWeight(1.5);

    line(
      0,
      5,
      0,
      flower.stem
    );

    noStroke();

    let c = flowerColors[flower.shade];

    fill(c[0], c[1], c[2]);

    for (let j = 0; j < flower.petals; j++) {
      let angle = TWO_PI * j / flower.petals;

      let px = cos(angle) * flower.size * 0.65;
      let py = sin(angle) * flower.size * 0.65;

      ellipse(
        px,
        py,
        flower.size * 0.8,
        flower.size * 0.8
      );
    }

    fill(231, 177, 78);
    circle(0, 0, flower.size * 0.55);

    pop();
  }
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
  fill(27, 35, 43, 185);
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

  // Heart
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

  // Letter number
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
  // Close letter if clicking outside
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

  // Open selected letter
  for (let i = 0; i < letters.length; i++) {
    let l = letters[i];

    let x = treeX + l.x * treeScale;
    let y = treeY + l.y * treeScale;

    if (
      dist(mouseX, mouseY, x, y) <
      55 * treeScale + 10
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

  letterScroll = constrain(
    letterScroll,
    0,
    maxScroll
  );

  return false;
}

// ========================================
// RESIZING
// ========================================

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);

  calculateTree();
  createFoliage();
  createGardenFlowers();

  letterScroll = 0;
}

