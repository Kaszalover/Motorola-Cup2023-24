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

