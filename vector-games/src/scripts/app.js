import * as PIXI from "pixi.js";
import { Asteroida } from "./asteroid";

const app = new PIXI.Application({ antialias: true, width: 800, height: 800 });
const maxHeight = 900;
const minHeight = -50;
const maxWidth = 900;
const minWidth = -50;
document.body.appendChild(app.view);

let a1 = new Asteroida(
  4,
  { x: 0, y: 0 },
  { x: 1, y: 1 },
  { width: maxWidth, height: maxHeight }
);
app.stage.addChild(a1.graphic);
let a2 = new Asteroida(
  4,
  { x: 0, y: 0 },
  { x: -1, y: 1 },
  { width: maxWidth, height: maxHeight }
);
app.stage.addChild(a2.graphic);
let a3 = new Asteroida(
  4,
  { x: 0, y: 0 },
  { x: 1, y: 2 },
  { width: maxWidth, height: maxHeight }
);
app.stage.addChild(a3.graphic);
let a4 = new Asteroida(
  4,
  { x: 0, y: 0 },
  { x: 1, y: -1 },
  { width: maxWidth, height: maxHeight }
);
app.stage.addChild(a4.graphic);

app.ticker.add(() => {
  a1.move();
  a2.move();
  a3.move();
  a4.move();
});

const statek = new PIXI.Graphics();

statek.lineStyle(2, 0xffffff, 1);
statek.moveTo(0 - 19, 0 - 29);
statek.lineTo(19 - 19, 58 - 29);
statek.lineTo(39 - 19, 0 - 29);
statek.moveTo(5 - 19, 12 - 29);
statek.lineTo(35 - 19, 12 - 29);
statek.moveTo(30 - 19, 0 - 19);
statek.lineTo(19 - 19, -30 - 19);
statek.lineTo(9 - 19, 0 - 19);
statek.setTransform(80, 100, 1, 1, 0, 0, 0, 0);
app.stage.addChild(statek);

/*document.addEventListener('keydown', function(event) {
  if(event.keyCode == 37) {
      statek.x += -5;
  }
  else if(event.keyCode == 39) {
    statek.x += 5;
  }
});
*/
app.ticker.add(() => {
  statek.rotation += 0.1;
});
statek.setTransform(300, 500);
statek.line.color = 0xff00ff;

//ufos
const ufo = new PIXI.Graphics();
ufo.lineStyle(2, 0xffffff, 1);
ufo.moveTo(27, 0);
ufo.lineTo(47, 0);
ufo.lineTo(55, 16);
ufo.lineTo(76, 31);
ufo.lineTo(55, 47);
ufo.lineTo(20, 47);
ufo.lineTo(0, 31);
ufo.lineTo(20, 16);
ufo.lineTo(27, 0);
ufo.moveTo(20, 16);
ufo.lineTo(55, 16);
ufo.moveTo(0, 31);
ufo.lineTo(76, 31);
app.stage.addChild(ufo);
ufo.setTransform(899, 800, 1, 1, 0, 0, 0, 0);

app.ticker.add(() => {
  ufo.x += -2;
  ufo.y += -2;
  if (ufo.x <= 700) {
    ufo.x += -2;
    ufo.y += 2.5;
    if (ufo.x <= 400) {
      ufo.x += -1.2;
      ufo.y += -4;
      if (ufo.x <= 50) {
        ufo.x += -1.2;
        ufo.y += 8;
      }
    }
  }
  if (ufo.x < minWidth) {
    ufo.x = 900;
  }

  if (ufo.y < minHeight) {
    ufo.y = 900;
  }
});

const asteroida_one = new PIXI.Graphics();
//asteroida 1
asteroida_one.lineStyle(2, 0xffffff, 1);
asteroida_one.moveTo(35, 0);
asteroida_one.lineTo(85, 0);
asteroida_one.lineTo(136, 33);
asteroida_one.lineTo(136, 49);
asteroida_one.lineTo(68, 84);
asteroida_one.lineTo(136, 102);
asteroida_one.lineTo(102, 136);
asteroida_one.lineTo(75, 117);
asteroida_one.lineTo(27, 136);
asteroida_one.lineTo(0, 84);
asteroida_one.lineTo(0, 33);
asteroida_one.lineTo(52, 33);
asteroida_one.lineTo(35, 0);

app.stage.addChild(asteroida_one);
asteroida_one.setTransform(-50, -50, 1, 1, 0, 0, 0, 0);

app.ticker.add(() => {
  // asteroida_one.moveTo(100,100);
  // asteroida_one.setTransform(200, 200, 1, 1, 0, 0, 0, 0);
  asteroida_one.x += 1.5;
  asteroida_one.y += 2.3;
  statek.rotation += 0.1;

  if (asteroida_one.x > maxWidth) {
    asteroida_one.x = -150;
  }

  if (asteroida_one.y > maxHeight) {
    asteroida_one.y = -150;
  }
});

//asteroida2
const asteroida_two = new PIXI.Graphics();
asteroida_two.lineStyle(2, 0xffffff, 1);
asteroida_two.moveTo(22, 0);
asteroida_two.lineTo(34, 10);
asteroida_two.lineTo(52, 0);
asteroida_two.lineTo(69, 17);
asteroida_two.lineTo(49, 26);
asteroida_two.lineTo(69, 42);
asteroida_two.lineTo(48, 69);
asteroida_two.lineTo(25, 59);
asteroida_two.lineTo(18, 69);
asteroida_two.lineTo(0, 51);
asteroida_two.lineTo(10, 35);
asteroida_two.lineTo(0, 17);
asteroida_two.lineTo(22, 0);
app.stage.addChild(asteroida_two);
//asteroida_one.setTransform(350, 900, 1, 1, 0, 0, 0, 0);
app.ticker.add(() => {
  // asteroida_one.moveTo(100,100);

  asteroida_two.x += -1.5;
  asteroida_two.y += -1.5;
  statek.rotation += 0.1;

  if (asteroida_two.x < minWidth) {
    asteroida_two.x = 900;
  }

  if (asteroida_two.y < minHeight) {
    asteroida_two.y = 900;
  }
});

//asteroida 3
const asteroida_three = new PIXI.Graphics();
asteroida_three.lineStyle(2, 0xffffff, 1);
asteroida_three.moveTo(26, 0);
asteroida_three.lineTo(52, 0);
asteroida_three.lineTo(69, 23);
asteroida_three.lineTo(69, 38);
asteroida_three.lineTo(44, 69);
asteroida_three.lineTo(26, 69);
asteroida_three.lineTo(30, 38);
asteroida_three.lineTo(13, 69);
asteroida_three.lineTo(0, 42);
asteroida_three.lineTo(17, 33);
asteroida_three.lineTo(0, 26);
asteroida_three.lineTo(26, 0);

asteroida_three.setTransform(600, 400, 1, 1, 0, 0, 0, 0);
app.stage.addChild(asteroida_three);

//asteroida 4
const asteroida_four = new PIXI.Graphics();
asteroida_four.lineStyle(2, 0xffffff, 1);
asteroida_four.moveTo(8, 0);
asteroida_four.lineTo(17, 8);
asteroida_four.lineTo(26, 0);
asteroida_four.lineTo(35, 7);
asteroida_four.lineTo(30, 16);
asteroida_four.lineTo(34, 26);
asteroida_four.lineTo(23, 35);
asteroida_four.lineTo(6, 35);
asteroida_four.lineTo(0, 30);
asteroida_four.lineTo(0, 8);
asteroida_four.lineTo(8, 0);

asteroida_four.setTransform(500, 500, 1, 1, 0, 0, 0, 0);
app.stage.addChild(asteroida_four);

console.log("Hi Zuzia!");
