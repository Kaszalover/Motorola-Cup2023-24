import * as PIXI from "pixi.js";
import { MotionBlurFilter } from "@pixi/filter-motion-blur";
import { ZoomBlurFilter } from "@pixi/filter-zoom-blur";
import { Gracz } from "./gracz";
import { Tor } from "./tor";
import { Wybuch } from "./wybuch";
import * as math from "mathjs";
import { sound } from '@pixi/sound';




PIXI.Assets.addBundle("fonts", {
  "Dotrice Regular":
    "assets/dotriceRegular.woff",

  "Lineal":
    "assets/Lineal.otf",

  "Crosterian":
    'assets/Crosterian.woff2',
});

const app = new PIXI.Application({ antialias: true, width: 800, height: 600 });
const maxHeight = 600;
const minHeight = -50;
const maxWidth = 800;
const minWidth = -50;

let transferTimer;
let gameState = "menu";
let liveCount = 3;
let gameOverTimeout = 100;
let exposionSet = new Set();
let sizeTitle = 60;
let zoomDirectionTitle = 1;

sound.add('background', 'assets/background.mp3');
// sound.add('something', 'assets/something.mp3');
sound.play('background', { loop: true, volume: 0.6, speed: 0.7 });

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
radar.visible = false;

document.addEventListener("keyup", (e) => {
  if (e.key === " " && gameState === "menu") {
    e.stopPropagation();
    tor.initializerGame();
    sound.play('something', { volume: 0.2, speed: 0.7, start: 0.7 });


    /*    
    gracz.restart();
    asteroidyRestart(asteroidy, app.stage);
    */
    mainTitleText.visible = false;
    playGameText.visible = false;
    gameState = "play";
  }
  if (e.key === " " && gameState === "over") {
    gameState = "menu";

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
  "♡♡♡♡",
  new PIXI.TextStyle({
    fontFamily: "Dotrice Regular",
    fontSize: 50,
    fill: "#ffffff",
  })
)
zyciaText.y = 50;
zyciaText.x = 10;
//gracz.zyciaText = zyciaText;

let tor = new Tor({ width: maxWidth, height: maxHeight }, app.stage, zyciaText);
app.stage.addChild(tor.graphics);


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
  scoreText.x = 10;

  mainTitleText = new PIXI.Text(
    "BATTLEZONE",
    new PIXI.TextStyle({
      fontFamily: "Lineal",
      fontSize: 100,
      lineJoin: 'round',
      stroke: '#00A36C',
      fill: "#00FF00",
      strokeThickness: 15,
    })
  );
  mainTitleText.anchor.x = 0.5;
  mainTitleText.anchor.y = 0.5;

  mainTitleText.y = 190;
  mainTitleText.x = maxWidth / 2;

  gameOverText = new PIXI.Text(
    "GAME OVER",
    new PIXI.TextStyle({
      fontFamily: "Lineal",
      fontSize: 180,
      fill: "#ff1111",
      lineJoin: 'round',
      stroke: '#640b0b',
      strokeThickness: 10,
    })
  );
  gameOverText.y = (maxHeight - gameOverText.getBounds().height) / 2;
  gameOverText.x = (maxWidth - gameOverText.getBounds().width) / 2;

  playGameText = new PIXI.Text(
    "P L A Y   G A M E",
    new PIXI.TextStyle({
      fontFamily: "Lineal",
      fontSize: 60,
      fill: "#FFFFFF",
      stroke: '#00A36C',
      lineJoin: 'round',
      strokeThickness: 1.5,
    })
  );
  playGameText.y = (maxHeight - playGameText.getBounds().height) / 2 + 50;
  playGameText.x = (maxWidth - playGameText.getBounds().width) / 2;

  playGameText.visible = false;
  gameOverText.visible = false;
  mainTitleText.visible = false;


  app.stage.addChild(playGameText);
  app.stage.addChild(gameOverText);
  app.stage.addChild(mainTitleText);
  app.stage.addChild(scoreText);
  app.stage.addChild(zyciaText);


  app.ticker.add(() => {
    if (gameState === "menu") {
      tor.score = 0;
      mainTitleText.visible = true;
      playGameText.visible = true;
      gameOverText.visible = false;
      scoreText.visible = false;
      zyciaText.visible = false;
      tor.hud.visible = false;
      updateTitleScale(mainTitleText);
    }
    if (gameState === "play") {
      tor.move();
      tor.hud.visible = true;
      radar.visible = true;
      scoreText.visible = true;
      scoreText.text = ("" + tor.score).padStart(10, "0");
      zyciaText.visible = true;
      if (!tor.hasPlayerLifes()) {
        gameState = "over";
        sound.play('something', { volume: 0.2, speed: 0.7, start: 0.7 });
      }
    }
    if (gameState === "over") {
      tor.move();
      gameOverText.visible = true;
      zyciaText.visible = false;
      tor.hud.visible = false;
      radar.visible = false;
      


    }
  });
});

function updateTitleScale(text) {
  sizeTitle += zoomDirectionTitle
  text.scale.x = sizeTitle / 40;
  text.scale.y = sizeTitle / 40;
  if (sizeTitle > 70) {
    zoomDirectionTitle = -1;
  }
  if (sizeTitle < 30) {
    zoomDirectionTitle = 1;
  }

}