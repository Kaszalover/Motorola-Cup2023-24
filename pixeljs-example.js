import * as PIXI from 'pixi.js';
import '@pixi/graphics-extras';

const app = new PIXI.Application({ antialias: true, resizeTo: window });

document.body.appendChild(app.view);

let graphics = new PIXI.Graphics();

//graphics.beginFill(0, 255, 0);
//graphics.drawRect(72222, 75, 100, 100);

// graphics.beginFill(0xFF3300);
graphics.lineStyle(2, 0xFFFFFF, 1);
graphics.moveTo(0, 0);
graphics.lineTo(19, 58);
graphics.lineTo(39, 0);
graphics.moveTo(5, 12)
graphics.lineTo(35, 12)
graphics.setTransform(80, 100, 1, 1, 0, 0, 0, 0);

app.stage.addChild(graphics);

graphics = new PIXI.Graphics();
graphics.lineStyle(2, 0xFFFFFF, 1);
graphics.moveTo(27, 0);
graphics.lineTo(47, 0);
graphics.lineTo(55, 16);
graphics.lineTo(76, 31);
graphics.lineTo(55, 47);
graphics.lineTo(20, 47);
graphics.lineTo(0, 31);
graphics.lineTo(20, 16);
graphics.lineTo(27, 0);
graphics.moveTo(20, 16);
graphics.lineTo(55, 16);
graphics.moveTo(0, 31);
graphics.lineTo(76, 31);

graphics.setTransform(100, 100, 1, 1, 0, 0, 0, 0);
app.stage.addChild(graphics);
graphics = new PIXI.Graphics();

graphics.lineStyle(2, 0xFFFFFF, 1);
graphics.moveTo(35, 0);
graphics.lineTo(85, 0);
graphics.lineTo(136, 33);
graphics.lineTo(136, 49);
graphics.lineTo(68, 84);
graphics.lineTo(136, 102);
graphics.lineTo(102, 136);
graphics.lineTo(75, 117);
graphics.lineTo(27, 136);
graphics.lineTo(0, 84);
graphics.lineTo(0, 33);
graphics.lineTo(52, 33);
graphics.lineTo(35, 0)
graphics.setTransform(200, 200, 1, 1, 0, 0, 0, 0);


app.stage.addChild(graphics);

graphics = new PIXI.Graphics();
graphics.lineStyle(2, 0xFFFFFF, 1);
graphics.moveTo(22, 0);
graphics.lineTo(34, 10);
graphics.lineTo(52, 0);
graphics.lineTo(69, 17);
graphics.lineTo(49, 26);
graphics.lineTo(69, 42);
graphics.lineTo(48, 69);
graphics.lineTo(25, 59);
graphics.lineTo(18, 69);
graphics.lineTo(0, 51);
graphics.lineTo(10, 35);
graphics.lineTo(0, 17);
graphics.lineTo(22, 0);

graphics.setTransform(400, 600, 1, 1, 0, 0, 0, 0);
app.stage.addChild(graphics);


graphics = new PIXI.Graphics();
graphics.lineStyle(2, 0xFFFFFF, 1);
graphics.moveTo(26, 0);
graphics.lineTo(52, 0);
graphics.lineTo(69, 23);
graphics.lineTo(69, 38);
graphics.lineTo(44, 69);
graphics.lineTo(26, 69);
graphics.lineTo(30, 38);
graphics.lineTo(13, 69);
graphics.lineTo(0, 42);
graphics.lineTo(17, 33);
graphics.lineTo(0, 26);
graphics.lineTo(26, 0);

graphics.setTransform(600, 400, 1, 1, 0, 0, 0, 0);
app.stage.addChild(graphics);


graphics = new PIXI.Graphics();
graphics.lineStyle(2, 0xFFFFFF, 1);
graphics.moveTo(8, 0);
graphics.lineTo(17, 8);
graphics.lineTo(26, 0);
graphics.lineTo(35, 7);
graphics.lineTo(30, 16);
graphics.lineTo(34, 26);
graphics.lineTo(23, 35);
graphics.lineTo(6, 35);
graphics.lineTo(0, 30);
graphics.lineTo(0, 8);
graphics.lineTo(8, 0);


graphics.setTransform(500, 500, 1, 1, 0, 0, 0, 0);
app.stage.addChild(graphics);

/*
// Rectangle
graphics.beginFill(0xDE3249);
graphics.drawRect(50, 50, 100, 100);
graphics.endFill();

// Rectangle + line style 1
graphics.lineStyle(2, 0xFEEB77, 1);
graphics.beginFill(0x650A5A);
graphics.drawRect(200, 50, 100, 100);
graphics.endFill();

// Rectangle + line style 2
graphics.lineStyle(12, 0xFFBD01, 2);

graphics.drawRect(350, 50, 100, 100);


// Rectangle 2
graphics.lineStyle(2, 0xFFFFFF, 1);
graphics.beginFill(0xAA4F08);
graphics.drawRect(530, 50, 140, 100);
graphics.endFill();

// Circle
graphics.lineStyle(0); // draw a circle, set the lineStyle to zero so the circle doesn't have an outline
graphics.beginFill(0xDE3249, 1);
graphics.drawCircle(100, 250, 50);
graphics.endFill();

// Circle + line style 1
graphics.lineStyle(2, 0xFEEB77, 1);
graphics.beginFill(0x650A5A, 1);
graphics.drawCircle(250, 250, 50);
graphics.endFill();

// Circle + line style 2
graphics.lineStyle(10, 0xFFBD01, 1);
graphics.beginFill(0xC34288, 1);
graphics.drawCircle(400, 250,50);
graphics.endFill();

// Ellipse + line style 2
graphics.lineStyle(2, 0xFFFFFF, 1);

graphics.drawEllipse(600, 250,70, 50);


// draw a shape
graphics.beginFill(0xFF3300);
graphics.lineStyle(4, 0xffd900, 1);
graphics.moveTo(50, 350);
graphics.lineTo(250, 350);
graphics.lineTo(100, 400);
graphics.lineTo(50, 350);
graphics.closePath();
graphics.endFill();

// draw a rounded rectangle
graphics.lineStyle(2, 0xFF00FF, 1);
graphics.beginFill(0x650A5A, 0.25);
graphics.drawRoundedRect(50, 440, 100, 100, 16);
graphics.endFill();

// draw star
graphics.lineStyle(2, 0xFFFFFF);
graphics.beginFill(0x35CC5A, 1);
graphics.drawStar(360, 370, 5, 50);
graphics.endFill();

// draw star 2
graphics.lineStyle(2, 0xFFFFFF);
graphics.beginFill(0xFFCC5A, 1);
graphics.drawStar(280, 510, 7, 50);
graphics.endFill();

// draw star 3
graphics.lineStyle(4, 0xFFFFFF);
graphics.beginFill(0x55335A, 1);
graphics.drawStar(470, 450, 4,80, 70, 50);
graphics.endFill();

// draw polygon
const path = [600, 370, 700, 460, 780, 420, 730, 570, 590, 520];

graphics.lineStyle(0);
graphics.beginFill(0x3500FA, 1);
graphics.drawPolygon(path);
graphics.endFill();
*/
