import * as PIXI from "pixi.js";
import { Asteroida } from "./asteroid";
import { Gracz } from "./gracz";

const app = new PIXI.Application({ antialias: true, width: 800, height: 800 });
const maxHeight = 800;
const minHeight = -50;
const maxWidth = 800;
const minWidth = -50;
document.body.appendChild(app.view);

let gracz = new Gracz(
  { width: maxWidth, height: maxHeight }
);
app.stage.addChild(gracz.graphic);

let asteroidy = [];
for (let index = 0; index < 5; index++) {
  let startX = Math.floor(Math.random() * maxWidth);
  let startY = Math.floor(Math.random() * maxHeight);

  let speedX = Math.random() - 0.5;
  let speedY = Math.random() - 0.5;
  speedX += speedX > 0 ? 0.5 : -0.5;
  speedY += speedY > 0 ? 0.5 : -0.5;

  let size = 1 + Math.floor(Math.random() * 4);
  let a1 = new Asteroida(
    size,
    { x: startX, y: startY },
    { x: speedX, y: speedY },
    { width: maxWidth, height: maxHeight }
  );
  asteroidy.push(a1);
  app.stage.addChild(a1.graphic);
}

app.ticker.add(() => {
  asteroidy.forEach((item, index) => {
    item.move();
  });
  gracz.move();
  //a2.move();
  //a3.move();
  //a4.move();
});

// const statek = new PIXI.Graphics();

// statek.lineStyle(2, 0xffffff, 1);
// statek.moveTo(0 - 19, 0 - 29);
// statek.lineTo(19 - 19, 58 - 29);
// statek.lineTo(39 - 19, 0 - 29);
// statek.moveTo(5 - 19, 12 - 29);
// statek.lineTo(35 - 19, 12 - 29);
// statek.moveTo(30 - 19, 0 - 19);
// statek.lineTo(19 - 19, -30 - 19);
// statek.lineTo(9 - 19, 0 - 19);
// statek.setTransform(80, 100, 1, 1, 0, 0, 0, 0);
// app.stage.addChild(statek);

// document.addEventListener('keydown', function (event) {
//   //   if(event.keyCode == 37) {
//   //       statek.x += -5;
//   if (event.keyCode == 38) {
//     statek.y += 5;
//   }

//   //   else if(event.keyCode == 39) {
//   //     statek.x += 5;
//   //   }
// });



//obracanie rakieta
// app.ticker.add(() => {
//   statek.rotation += 0.1;
// });
// statek.setTransform(300, 500);
// statek.line.color = 0xff00ff;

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
