import * as PIXI from "pixi.js";
import { MotionBlurFilter } from "@pixi/filter-motion-blur";
import { ZoomBlurFilter } from "@pixi/filter-zoom-blur";
import { Gracz } from "./gracz";
import { Tor } from "./tor";
import { Wybuch } from "./wybuch";
import * as math from "mathjs";

PIXI.Assets.addBundle("fonts", {
  "Dotrice Regular":
    "https://pixijs.com/assets/webfont-loader/Dotrice-Regular.woff",

  "Lineal":
    "https://pixijs.com/assets/webfont-loader/Lineal.otf",

  "Crosterian":
    'https://pixijs.com/assets/webfont-loader/Crosterian.woff2',
});

const app = new PIXI.Application({ antialias: true, width: 800, height: 600 });
const maxHeight = 600;
const minHeight = -50;
const maxWidth = 800;
const minWidth = -50;

let transferTimer;
let score = 0;
let gameState = "menu";
let liveCount = 3;
let gameOverTimeout = 100;
let exposionSet = new Set();
let tor = new Tor({ width: maxWidth, height: maxHeight }, app.stage);
app.stage.addChild(tor.graphics);


let radar = new PIXI.Graphics();

radar.lineStyle(1, 0xFFFFFF, 1);
radar.drawCircle(400, 70, 60);
radar.moveTo(400, 70);
radar.lineTo(354, 30);
radar.moveTo(400, 70);
radar.lineTo(446, 30);
radar.moveTo(340, 70);
radar.lineTo(330, 70);
radar.moveTo(460, 70);
radar.lineTo(470, 70);
radar.moveTo(400, 10);
radar.lineTo(400, 0);
radar.moveTo(400, 130);
radar.lineTo(400, 140);
app.stage.addChild(radar);

document.addEventListener("keyup", (e) => {
  if (e.key === " " && gameState === "menu") {
    e.stopPropagation();
    /*    
    gracz.restart();
    asteroidyRestart(asteroidy, app.stage);
    */
    mainTitleText.visible = false;
    playGameText.visible = false;
    gameState = "play";
  }
}
);

document.body.appendChild(app.view);

// let gracz = new Gracz(tor);
// app.stage.addChild(gracz.graphic);

// new MotionBlurFilter([3, 13], 10),
//app.stage.filters = [zoomBlur];

let zyciaText;
zyciaText = new PIXI.Text(
  "♡♡♡",
  new PIXI.TextStyle({
    fontFamily: "Dotrice Regular",
    fontSize: 50,
    fill: "#ffffff",
  })
)
zyciaText.y = 50;
zyciaText.x = minWidth + zyciaText.getBounds().width - 10;
//gracz.zyciaText = zyciaText;


let scoreText, mainTitleText, gameOverText, playGameText;
PIXI.Assets.loadBundle("fonts").then(() => {
  scoreText = new PIXI.Text(
    "0000000",
    new PIXI.TextStyle({
      fontFamily: "Lineal",
      fontSize: 50,
      fill: "#ffffff",
    })
  );
  scoreText.y = 1;
  scoreText.x = minWidth + scoreText.getBounds().width - 100;

  mainTitleText = new PIXI.Text(
    "TEMPEST",
    new PIXI.TextStyle({
      fontFamily: "Lineal",
      fontSize: 220,
      lineJoin: 'round',
      stroke: '#EFFD5F',
      fill: "#CA3433",
      strokeThickness: 8,
    })
  );

  mainTitleText.y = 100;
  mainTitleText.x = (maxWidth - mainTitleText.getBounds().width) / 2;

  gameOverText = new PIXI.Text(
    "GAME OVER",
    new PIXI.TextStyle({
      fontFamily: "Dotrice Regular",
      fontSize: 50,
      fill: "#ff1111",
    })
  );
  gameOverText.y = (maxHeight - gameOverText.getBounds().height) / 2;
  gameOverText.x = (maxWidth - gameOverText.getBounds().width) / 2;

  playGameText = new PIXI.Text(
    "P L A Y   G A M E",
    new PIXI.TextStyle({
      fontFamily: "Lineal",
      fontSize: 80,
      fill: "#FFFFFF",
    })
  );
  playGameText.y = (maxHeight - playGameText.getBounds().height) / 2 + 50;
  playGameText.x = (maxWidth - playGameText.getBounds().width) / 2;

  playGameText.visible = false;
  gameOverText.visible = false;
  mainTitleText.visible = false;

  /*
  app.stage.addChild(playGameText);
  app.stage.addChild(gameOverText);
  app.stage.addChild(mainTitleText);
  app.stage.addChild(scoreText);
  app.stage.addChild(zyciaText);
*/

  app.ticker.add(() => {

    tor.move();

  });
});