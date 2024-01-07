import * as PIXI from "pixi.js";
import { Asteroida } from "./asteroid";
import { Gracz } from "./gracz";
import { Ufo } from "./ufo";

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

let ufo = new Ufo(
  { width: maxWidth, height: maxHeight }
);
app.stage.addChild(ufo.graphic);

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
  ufo.move();
  //a2.move();
  //a3.move();
  //a4.move();
});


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

