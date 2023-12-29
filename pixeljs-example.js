import * as PIXI from 'pixi.js';
import '@pixi/graphics-extras';

const app = new PIXI.Application({ antialias: true, resizeTo: window });

document.body.appendChild(app.view);

const statek = new PIXI.Graphics();

statek.lineStyle(2, 0xFFFFFF, 1);
statek.moveTo(0-19, 0-29);
statek.lineTo(19-19, 58-29);
statek.lineTo(39-19,0-29);
statek.moveTo(5-19,12-29)
statek.lineTo(35-19,12-29)
statek.moveTo(30-19,0-19)
statek.lineTo(19-19,-30-19)
statek.lineTo(9-19,0-19)
statek.setTransform(80, 100, 1, 1, 0, 0, 0, 0);
app.stage.addChild(statek);
app.ticker.add(() =>
{
    
    statek.rotation += 0.1;
});
statek.setTransform(300, 500);
statek.line.color =  0xFF00FF;


let graphics = new PIXI.Graphics();
graphics.lineStyle(2, 0xFFFFFF, 1);
graphics.moveTo(27,0);
graphics.lineTo(47, 0);
graphics.lineTo(55, 16);
graphics.lineTo(76,31);
graphics.lineTo(55,47);
graphics.lineTo(20, 47);
graphics.lineTo(0, 31);
graphics.lineTo(20, 16);
graphics.lineTo(27,0);
graphics.moveTo(20, 16);
graphics.lineTo(55,16);
graphics.moveTo(0, 31);
graphics.lineTo(76, 31);

graphics.setTransform(100, 100, 1, 1, 0, 0, 0, 0);
app.stage.addChild(graphics);
graphics = new PIXI.Graphics();

graphics.lineStyle(2, 0xFFFFFF, 1);
graphics.moveTo(35,0);
graphics.lineTo(85,0);
graphics.lineTo(136, 33);
graphics.lineTo(136, 49);
graphics.lineTo(68,84);
graphics.lineTo(136,102);
graphics.lineTo(102,136);
graphics.lineTo(75, 117);
graphics.lineTo(27, 136);
graphics.lineTo(0,84);
graphics.lineTo(0,33);
graphics.lineTo(52,33);
graphics.lineTo(35,0)
graphics.setTransform(200, 200, 1, 1, 0, 0, 0, 0);


app.stage.addChild(graphics);

graphics = new PIXI.Graphics();
graphics.lineStyle(2, 0xFFFFFF, 1);
graphics.moveTo(22,0);
graphics.lineTo(34,10);
graphics.lineTo(52,0);
graphics.lineTo(69,17);
graphics.lineTo(49,26);
graphics.lineTo(69,42);
graphics.lineTo(48,69);
graphics.lineTo(25,59);
graphics.lineTo(18,69);
graphics.lineTo(0,51);
graphics.lineTo(10,35);
graphics.lineTo(0,17);
graphics.lineTo(22,0);

graphics.setTransform(400, 600, 1, 1, 0, 0, 0, 0);
app.stage.addChild(graphics);


graphics = new PIXI.Graphics();
graphics.lineStyle(2, 0xFFFFFF, 1);
graphics.moveTo(26,0);
graphics.lineTo(52,0);
graphics.lineTo(69,23);
graphics.lineTo(69,38);
graphics.lineTo(44,69);
graphics.lineTo(26,69);
graphics.lineTo(30,38);
graphics.lineTo(13,69);
graphics.lineTo(0,42);
graphics.lineTo(17,33);
graphics.lineTo(0,26);
graphics.lineTo(26,0);

graphics.setTransform(600, 400, 1, 1, 0, 0, 0, 0);
app.stage.addChild(graphics);


graphics = new PIXI.Graphics();
graphics.lineStyle(2, 0xFFFFFF, 1);
graphics.moveTo(8-17,0-17);
graphics.lineTo(17-17,8-17);
graphics.lineTo(26-17,0-17);
graphics.lineTo(35-17,7-17);
graphics.lineTo(30-17,16-17);
graphics.lineTo(34-17,26-17);
graphics.lineTo(23-17,35-17);
graphics.lineTo(6-17,35-17);
graphics.lineTo(0-17,30-17);
graphics.lineTo(0-17,8-17);
graphics.lineTo(8-17,0-17);
app.ticker.add(() =>
{
    
    graphics.rotation += 0.1;
});
graphics.setTransform(500, 500);
graphics.scale.set(2, 2);
app.stage.addChild(graphics);
