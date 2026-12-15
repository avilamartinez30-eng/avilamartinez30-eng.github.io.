let gameState='intro'
let score=0;
let highscore=0;
let treeSpeed=4;
let player={ x:300, y:150, velX:0, velY:0, maxSpeed:6};
let trees=[];

function setup() {
  createCanvas(600, 600);
  textAlign(CENTER);

  let saved = getItem('skiHighScore');

  if (saved !== null) {
    highscore = Number(saved);
  }

  makeTrees();
}

function draw(){
    background (250);
    switch (gameState){
        case 'intro':
            showIntro();
            if(keyIsDown(32)){startGame();}
            break;
            case 'playing':
                playGame();
                break;
                case 'gameover':
                    showScene();
                    showGameOver();
                    if(keyIsDown(82)){startGame()};
                        break; } }
    function playGame(){
        movePlayer();
        moveTrees();
        
        score= score + treeSpeed /10;
        treeSpeed = min (4+score/200,8);
        showScene();
        fill (0);
        textSize(20);
        textAlign(LEFT);
        text('Score:'+ floor(score), 15,30);
        textAlign(CENTER);
        checkCrash();

    }
    function makeTrees(){
        trees =[];
        for (let i=0; i<15; i++){
            trees.push({x: random(width),y:random(700) + 300});
        }
        }

    function moveTrees(){
    for(let i=0; i<trees.length; i++) {
        trees [i].y-=treeSpeed;
        if(trees[i].y <=-30){
            trees[i].y=720;
            trees[i].x=random(width);
        
        }
    }
    }
    function drawTree(tree){
        fill(20,130,40);
        noStroke();
        triangle(tree.x+15,tree.y,tree.x,tree.y+30,tree.x+30,tree.y+30)
    }
    function treeHitsPlayer(tree) {
  return (
    player.x + 7 > tree.x &&
    player.x - 7 < tree.x + 30 &&
    player.y + 12 > tree.y &&
    player.y - 12 < tree.y + 30
  );
}
function movePlayer() {
  let targetX = 0;
  let targetY = 0;

  if (keyIsDown(LEFT_ARROW)) {
    targetX -= player.maxSpeed;
  }
  if (keyIsDown(RIGHT_ARROW)) {
    targetX += player.maxSpeed;
  }
  if (keyIsDown(UP_ARROW)) {
    targetY -= player.maxSpeed;
  }
  if (keyIsDown(DOWN_ARROW)) {
    targetY += player.maxSpeed;
  }

  player.velX = lerp(player.velX, targetX, 0.25);
  player.velY = lerp(player.velY, targetY, 0.25);

  player.x += player.velX;
  player.y = constrain(player.y + player.velY, 20, height - 20);
}
function drawSkier(skier) {
  push();

  translate(skier.x, skier.y);

  if (abs(skier.velX) > 0.1 || abs(skier.velY) > 0.1) {
    rotate(atan2(-skier.velX, skier.velY));
  }

  fill(0);
  noStroke();

  // Left ski
  rect(-6, -16, 3, 32, 2);

  // Right ski
  rect(3, -16, 3, 32, 2);

  pop();
}

function showScene(){
    for(let i=0; i<trees.length; i++){
        drawTree(trees[i]);
    }
    drawSkier(player);
}
function checkCrash() {
  let offScreen = player.x > width + 20 || player.x < -20;
  let hitTree = trees.some(treeHitsPlayer);

  if (offScreen || hitTree) {
    gameState = 'gameover';

    if (floor(score) > highscore) {
      highscore = floor(score);
      storeItem('skiHighScore', highscore);
    }
  }
}
function startGame(){
    makeTrees();
    player.x = 300;
    player.y =150;
    player.velX=0;
    player.velY =0;
    score=0;
    treeSpeed=4;
    gameState='playing';

}
function showIntro() {
  fill(0);
  textSize(50);
  text('SKIING GAME', width / 2, height / 3);
textSize(30);
  text('Use the arrow keys to move.', width / 2, height / 2);
  text('Avoid the trees!', width / 2, height / 2 + 60);
  fill(20, 130, 40);
  text('Click to start', width / 2, height / 2 + 140);
  fill(0);
  textSize(22);
  text('High score: ' + highscore, width / 2, height / 2 + 190);
}
function showGameOver(){
    fill(255,0,0);
    textSize(45);
    text('GAME OVER', width/2,80);
    fill(0);
    textSize(28);
  text('Score: ' + floor(score) + '  High Score: ' + highscore, width/2, 130);
    textSize(35);
    text('RESTART',width/2, height/2 +150);
    
}
function mouseClicked() {
  if (gameState === 'intro') {
    startGame();
  }

  else if (
    gameState === 'gameover' &&
    mouseX > width/2 - 100 &&
    mouseX < width/2 + 100 &&
    mouseY > height/2 + 120 &&
    mouseY < height/2 + 180
  ) {
    startGame();
  }
}
function keyPressed() {
  if (gameState === 'gameover' && key === 'r') {
    startGame();
  }

  if ([LEFT_ARROW, RIGHT_ARROW, UP_ARROW, DOWN_ARROW, 32].includes(keyCode)) {
    return false;
  }
}