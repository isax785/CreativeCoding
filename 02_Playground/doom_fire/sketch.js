const W = 400;
const H = 400;
const N = 80; // number of squares per row
const R = 50;  // number of rows
const S = W / N; // size of each square
let wind = 3;
const sq = Array.from(Array(R), () => new Array(N).fill(0));;
let i, j;
let s = 90, l=40, h=100;
const DECAY = 4;

function setup() {
  createCanvas(W, H);
  colorMode(HSL, 360, 100, 100);
  sq[0].fill(h);
  
}

function draw() {

  background(20, 40, 40);
  noStroke();
  for (j=0; j<N; j++) {
    fill(sq[0][j], s, l);
    square(j*S, H-S, S);
  }
  for (i=1; i<R; i++) {
    for (j=0; j<N; j++) {
      sq[i][j] = sq[i-1][j] - Math.ceil(Math.random() * DECAY);
      if (sq[i][j]<0) {
        fill(0, 0, l);
      }
      else {
        fill(sq[i][j], s, l);
      }
      square(j*S, H-S*i, S);

    }
  }
}



// -------------------------------
// function setup() { 
//     createCanvas(600, 600);
//     colorMode(HSB, 360, 100, 100);
//     noLoop();
// }

// function draw() { 
//     background(0, 0, 100);
  
//     for (var i = 0; i < 10; i = i + 1) {
//         var x = 50 + i * 50;
//         var y = 300;
//         var h = i * 20;
//         var s = random(20, 80);
//         fill(h, s, 100);
//         rect (x, y, 40, 40);
//     }
// }

