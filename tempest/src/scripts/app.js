import * as PIXI from "pixi.js";
import { MotionBlurFilter } from "@pixi/filter-motion-blur";
import { ZoomBlurFilter } from "@pixi/filter-zoom-blur";
import { Asteroida } from "./asteroid";
import { Gracz } from "./gracz";
import { Fllipper } from "./flliper";
import { Tor } from "./tor";
import { Wybuch } from "./wybuch";
import { Tankers } from "./tankers";
import { Spikers } from "./spikers";
import { Fuseball } from "./fuseball";
import * as math from "mathjs";

import { sound } from '@pixi/sound';
sound.add('crash', 'assets/crash.mp3');
sound.add('baceLine', 'assets/baceLine.mp3');
sound.add('levelUp', 'assets/levelUp.mp3');
sound.add(`crashTwo`, 'assets/crashTwo.mp3');

PIXI.Assets.addBundle("fonts", {
  "Dotrice Regular":
    "https://pixijs.com/assets/webfont-loader/Dotrice-Regular.woff",

  "Lineal":
    "https://pixijs.com/assets/webfont-loader/Lineal.otf",

  "Crosterian":
    'https://pixijs.com/assets/webfont-loader/Crosterian.woff2',
});

const app = new PIXI.Application({ antialias: true, width: 800, height: 800 });
const maxHeight = 800;
const minHeight = -50;
const maxWidth = 800;
const minWidth = -50;

let transferTimer;
let score = 0;
let gameState = "menu";
let gameOverTimeout = 100;
let exposionSet = new Set();
let tor = new Tor({ width: maxWidth, height: maxHeight }, app.stage);
app.stage.addChild(tor.graphics);
let levelNumber = 1;
let xCount = 0;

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
    tor.initializeLevelOpponents();
  }

  if (e.key === " " && gameState === "over") {
    gameState = "menu";
    levelNumber = 1;

  }


  if (e.key === "x" && xCount === 0) {
    tor.opponents.forEach((o) => {
      app.stage.removeChild(o.graphics);
      tor.opponents.delete(o);
      o.clearBullets();
      score = score + o.score;
      let wybuch = new Wybuch(tor, o.slot, o.distance);
      exposionSet.add(wybuch);
      app.stage.addChild(wybuch.graphics);
      xCount = xCount + 1;
      tor.flicking();
    });

  }


});

document.body.appendChild(app.view);



let gwiazdy = new PIXI.Graphics();
gwiazdy.lineStyle(2, 0xffffff, 0.5);
for (let index = 0; index < 200; index++) {
  let x = Math.random() * 400 - 200;
  let y = Math.random() * 400 - 200;
  gwiazdy.drawCircle(x, y, 0.5);
}
gwiazdy.position.x = maxWidth / 2;
gwiazdy.position.y = maxWidth / 2;
//app.stage.addChild(gwiazdy);

let zoomBlur = new ZoomBlurFilter();

zoomBlur.center = [maxWidth / 2, maxHeight / 2];
//zoomBlur.centerX = maxWidth / 2;
//zoomBlur.centerY = maxHeight / 2;
zoomBlur.strength = 0.01;
zoomBlur.strength = 0.01 + gwiazdy.scale.x / 10;
// gwiazdy.filters = [zoomBlur];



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

let gracz = new Gracz(tor, zyciaText);
app.stage.addChild(gracz.graphic);


let blur = new MotionBlurFilter([3, 4], 10);

app.stage.filters = [blur];

let levelText;
levelText = new PIXI.Text(
  "level : 00",
  new PIXI.TextStyle({
    fontFamily: "Lineal",
    fontSize: 45,
    fill: "#ffffff",
  })
)
levelText.y = 750;
levelText.x = maxWidth - levelText.getBounds().width;

let scoreText, mainTitleText, gameOverText, playGameText, avoidSpikesText;
avoidSpikesText = new PIXI.Text(
  "AVOID SPIKES",
  new PIXI.TextStyle({
    fontFamily: "Lineal",
    fontSize: 40,
    stroke: '0x44ff00',
    fill: "0x00000000",
    strokeThickness: 1,
  })
);
avoidSpikesText.y = 80;
avoidSpikesText.x = (maxWidth - avoidSpikesText.getBounds().width) / 2;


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
  sound.play('baceLine', { loop: true, volume: 0.2, speed: 0.7 });
  playGameText.visible = false;
  gameOverText.visible = false;
  mainTitleText.visible = false;
  avoidSpikesText.visible = false;
  levelText.visible = false;
  zyciaText.visible = false;


  app.stage.addChild(playGameText);
  app.stage.addChild(gameOverText);
  app.stage.addChild(mainTitleText);
  app.stage.addChild(scoreText);
  app.stage.addChild(zyciaText);
  app.stage.addChild(avoidSpikesText);
  app.stage.addChild(levelText);


  levelText.text = "level : " + 1;



  app.ticker.add(() => {
    if (gameState === "menu") {
      score = 0;
      mainTitleText.visible = true;
      playGameText.visible = true;
      gameOverText.visible = false;
      gracz.visible = false;
      levelText.visible = false;
      scoreText.visible = false;
      zyciaText.visible = false;
      tor.resetNets();
      tor.move();
      tor.clearOpponents();
      gracz.initLives();
      tor.trackIndex = 0;
      levelText.text = "level : " + 1;
      tor.maxLevelOpponentsCount = 3;
      xCount = 0;
    }

    if (gameState === "play") {
      gracz.visible = true;
      scoreText.visible = true;
      scoreText.text = score.toString().padStart(7, "0").slice(-7);
      zyciaText.visible = true;
      levelText.visible = true;

      gwiazdy.scale.x += 0.02;
      gwiazdy.scale.y += 0.02;

      if (gwiazdy.scale.x > 5) {
        gwiazdy.scale.x = 0.5;
        gwiazdy.scale.y = 0.5;
      }

      zoomBlur.strength = 0.01 + gwiazdy.scale.x / 10;
      tor.move();
      gracz.move(app.stage);
      tor.opponents.forEach((element) => {
        element.move();
        if (element.isEnd) {
          tor.opponents.delete(element);
          app.stage.removeChild(element.graphics);
          element.clearBullets();
          tankerTransformation(element, tor.opponents);
        }
      });

      moveExplosions(exposionSet, app.stage);

      checkCollisionAllBullets(gracz.bullets, tor.opponents, app.stage, exposionSet);
      checkCollision(gracz, tor.opponents);
      checkCollisionBulletsNets(gracz.bullets, tor.nets);

      if (checkCollisionPlayerOpponentsBullets(gracz, tor.opponents, app.stage, exposionSet)) {
        gracz.oneLiveDeath();
        let wybuch = new Wybuch(tor, gracz.slot, gracz.distance, true);
        exposionSet.add(wybuch);
        app.stage.addChild(wybuch.graphics);
      }

      if (gracz.hasLives === false) {
        gameState = "over";
        //gameOverTimeout = 100;
      }

      if (tor.isLevelEmpty) {
        transferTimer = 100;
        gameState = "avoid-spikes";
        sound.play('levelUp', { loop: false, volume: 0.8, speed: 1, end: 2.8 });
      }
    }
    if (gameState === "avoid-spikes") {
      transferTimer--;
      avoidSpikesText.visible = (transferTimer / 2) % 2 === 0;
      tor.move();
      gracz.move(app.stage);
      moveExplosions(exposionSet, app.stage);
      checkCollisionBulletsNets(gracz.bullets, tor.nets);
      //sound.play('levelUp', {volume: 1, speed: 1, end:1});

      if (transferTimer <= 0) {
        transferTimer = 40;
        gameState = "transfer";
        tor.levelUp();
        avoidSpikesText.visible = false;
      }
    }
    if (gameState === "transfer") {
      tor.move();
      //sound.play('levelUp', { loop: false, volume: 1, speed: 1 });
      gracz.move(app.stage);
      moveExplosions(exposionSet, app.stage);
      checkCollisionBulletsNets(gracz.bullets, tor.nets);
      transferTimer--;
      if (transferTimer == 20) {
        gracz.clearBullets();
        gracz.visible = false;
      }
      if (transferTimer === 0) {
        levelUp();
        gameState = "play";
        gracz.visible = true;
        tor.initializeLevelOpponents();
      }
    }

    if (gameState === "over") {
      gracz.visible = false;
      gameOverText.visible = true;
      //sound.play('crashTwo', { speed: 0.5, end: 1, volume: 2 });



      tor.opponents.forEach((element) => {
        element.move();
        if (element.isEnd) {
          tor.opponents.delete(element);
          app.stage.removeChild(element.graphics);
          element.clearBullets();
          tankerTransformation(element, tor.opponents);
        }
      });

      moveExplosions(exposionSet, app.stage);
      // asteroidy.forEach((item) => {
      //   item.move();
      // });
      // wybuchy.forEach((item) => {
      //   item.move();
      // });

      // gracz.move(app.stage);
      // ufo.move(app.stage);
      // gameOverTimeout--;
      if (gameOverTimeout < 0) {
        gameOverText.visible = false;
        gameState = "menu";
        score = 0;
      }
    }

  });

});




function moveExplosions(explosions, stage) {
  explosions.forEach((element) => {
    element.move();
    if (element.isEnd) {
      explosions.delete(element);
      stage.removeChild(element.graphics);
    }
  });
}

function checkCollisionPlayerOpponentsBullets(player, opponents, stage, explosions) {
  let isPlayerHit = false;
  if (player.isDeathless) {
    return false;
  }
  opponents.forEach((opponent) => {
    if (isPlayerHit) {
      return isPlayerHit;
    }
    if (player.slot === opponent.slot && player.slot != -1 && opponent.isOnSlot) {
      if ((opponent.distance - 0.2 < player.distance) && (opponent.distance + 0.2 > player.distance)) {
        let wybuch = new Wybuch(tor, player.slot, player.distance);
        explosions.add(wybuch);
        stage.addChild(wybuch.graphics);
        sound.play('crash', { volume: 1000, speed: 2, end: 1.5 });
        opponent.clearBullets();
        opponents.delete(opponent);
        stage.removeChild(opponent.graphics);
        isPlayerHit = true;
      }
    }

    opponent.bullets.forEach((ob) => {
      if (isPlayerHit) {
        return isPlayerHit;
      }
      if (player.slot === ob.slot && player.slot != -1) {
        if ((ob.distance - 0.2 < player.distance) && (ob.distance + 0.2 > player.distance)) {
          let wybuch = new Wybuch(tor, player.slot, player.distance);
          explosions.add(wybuch);
          stage.addChild(wybuch.graphics);
          sound.play('crashTwo', { volume: 0.1, speed: 2, end: 1 });
          opponent.bullets.delete(ob);
          stage.removeChild(ob.graphics);
          ob.slot = -1;
          isPlayerHit = true;
        }
      }
    });
  });
  return isPlayerHit;
}

function checkCollisionAllBullets(bullets, opponents, stage, explosions) {
  bullets.forEach((b) => {
    opponents.forEach((opponent) => {
      opponent.bullets.forEach((ob) => {
        if (b.slot === ob.slot && b.slot != -1) {
          if ((ob.distance - 0.2 < b.distance) && (ob.distance + 0.2 > b.distance)) {
            let wybuch = new Wybuch(tor, b.slot, b.distance);
            explosions.add(wybuch);
            stage.addChild(wybuch.graphics);
            sound.play('crashTwo', { volume: 0.1, speed: 2, end: 1 });
            bullets.delete(b);
            stage.removeChild(b.graphics);
            b.slot = -1;
            opponent.bullets.delete(ob);
            stage.removeChild(ob.graphics);
            ob.slot = -1;

          }
        }
      });

    });
  });
}

function checkCollisionBulletsNets(bullets, nets) {
  nets.forEach((net) => {
    if (net.isEmpty) {
      return;
    }
    bullets.forEach((bullet) => {
      if (bullet.slot === net.slot) {
        if ((net.distance - 0.2 < bullet.distance) && (net.distance + 0.2 > bullet.distance)) {
          net.decreaseDistance();
          bullets.delete(bullet);
          app.stage.removeChild(bullet.graphics);
          sound.play('crashTwo', { volume: 0.1, speed: 2, end: 1 });
          let wybuch = new Wybuch(tor, bullet.slot, bullet.distance);
          exposionSet.add(wybuch);
          app.stage.addChild(wybuch.graphics);
        }
      }
    });
  });
}

function checkCollision(player, opponents) {
  opponents.forEach((opponent) => {
    if (!opponent.isOnSlot) {
      return;
    }
    player.bullets.forEach((bullet) => {
      if (bullet.slot !== opponent.slot) {
        return;
      }
      if (
        opponent.distance - 0.4 < bullet.distance &&
        opponent.distance + 0.4 > bullet.distance
      ) {
        let wybuch = new Wybuch(tor, opponent.slot, opponent.distance);
        exposionSet.add(wybuch);
        score = score + opponent.score;
        app.stage.addChild(wybuch.graphics);
        app.stage.removeChild(opponent.graphics);
        opponents.delete(opponent);
        opponent.clearBullets();
        tankerTransformation(opponent, opponents);
        opponent.slot = -1;
        sound.play('crashTwo', { volume: 0.1, speed: 2, end: 1 });
        player.bullets.delete(bullet);
        app.stage.removeChild(bullet.graphics);
      }
    });
  });
}





function tankerTransformation(opponent, opponents) {
  if (opponent instanceof Tankers) {
    let f1 = new Fllipper(tor, tor.nextLeftSlot(opponent.slot), opponent.distance);
    opponents.add(f1);
    app.stage.addChild(f1.graphics);
    console.log(`${opponent.slot} L: ${f1.slot}`);

    f1 = new Fllipper(tor, tor.nextRightSlot(opponent.slot), opponent.distance);
    opponents.add(f1);
    app.stage.addChild(f1.graphics);
    console.log(`${opponent.slot} L: ${f1.slot}`);
  }
}

function levelUp() {
  console.log(`tor nr: ${tor.trackIndex}`);
  levelNumber++;
  levelText.text = "level : " + levelNumber;
  xCount = 0;

}
/*
function graczWybuch() {
  if (gracz.jestNiesmiertelny) {
    return;
  }
  gracz.wybuch();
}

function sprawdzKolizjeGracza() {
  if (!gracz.jestNaScenie) {
    return;
  }
  let graczBounds = gracz.graphic.getBounds(false);
  let asteroidyKolizyjne = [];
  asteroidy.forEach((item, index) => {
    let astroBounds = item.graphic.getBounds(false);
    if (testForAABB(graczBounds, astroBounds)) {
      graczWybuch();
      score += 10;
      asteroidyKolizyjne.push(item);
    }
  });

  asteroidyKolizyjne.forEach((item) => {
    asteroidy.delete(item);
    app.stage.removeChild(item.graphic);

    item.wybuch().forEach((astero) => {
      app.stage.addChild(astero.graphic);
      asteroidy.add(astero);
    });
  });
}

function sprawdzKolizjePociski(stage) {
  gracz.wystrzelonePociski.forEach((pocisk) => {
    let ufoBounds = ufo.graphic.getBounds(false);
    let pociskBounds = pocisk.graphic.getBounds(false);
    let asteroidyKolizyjne = [];
    asteroidy.forEach((item, index) => {
      let astroBounds = item.graphic.getBounds(false);
      if (testForAABB(pociskBounds, astroBounds)) {
        asteroidyKolizyjne.push(item);
        gracz.usunPocisk(pocisk, stage);
        score += 10;
        asteroidaWybuch(item);
      }
    });

    if (ufo.jestWidoczne && testForAABB(pociskBounds, ufoBounds)) {
      gracz.usunPocisk(pocisk, stage);
      score += 100;
      ufoWybuch();
    }

    asteroidyKolizyjne.forEach((item) => {
      asteroidy.delete(item);
      app.stage.removeChild(item.graphic);

      item.wybuch().forEach((astero) => {
        app.stage.addChild(astero.graphic);
        asteroidy.add(astero);
      });
    });
  });
}

function ufoWybuch() {
  const w = new Wybuch({ x: ufo.position.x, y: ufo.position.y });
  app.stage.addChild(w.graphic);
  wybuchy.add(w);
  ufo.wybuch();
}

function asteroidaWybuch(asteroid) {
  const wastWyb = new Wybuch({
    x: asteroid.position.x,
    y: asteroid.position.y,
  });
  app.stage.addChild(wastWyb.graphic);
  wybuchy.add(wastWyb);
}

function sprawdzKolizjeUfo() {
  if (!ufo.jestWidoczne) {
    return;
  }
  let ufoBounds = ufo.graphic.getBounds(false);
  let asteroidyKolizyjne = [];
  asteroidy.forEach((item, index) => {
    let astroBounds = item.graphic.getBounds(false);
    if (testForAABB(ufoBounds, astroBounds)) {
      ufoWybuch();
      asteroidyKolizyjne.push(item);
      asteroidaWybuch(item);
    }
  });

  if (!gracz.jestNaScenie) {
    return;
  }

  let graczBounds = gracz.graphic.getBounds(false);
  if (testForAABB(ufoBounds, graczBounds)) {
    ufoWybuch();
    graczWybuch();
  }

  asteroidyKolizyjne.forEach((item) => {
    asteroidy.delete(item);
    app.stage.removeChild(item.graphic);

    item.wybuch().forEach((astero) => {
      app.stage.addChild(astero.graphic);
      asteroidy.add(astero);
    });
  });
}
function sprawdzKolizjeUfoPocisk(stage) {
  ufo.wystrzelonePociski.forEach((pocisk) => {
    let ufoPociskBounds = pocisk.graphic.getBounds(false);
    let graczBounds = gracz.graphic.getBounds(false);
    let asteroidyKolizyjne = [];
    asteroidy.forEach((item, index) => {
      let astroBounds = item.graphic.getBounds(false);
      if (testForAABB(ufoPociskBounds, astroBounds)) {
        asteroidyKolizyjne.push(item);
        gracz.usunPocisk(pocisk, stage);
        score += 10;
        asteroidaWybuch(item);
      }
    });
    if (ufo.jestWidoczne && testForAABB(graczBounds, ufoPociskBounds)) {
      graczWybuch();
      ufo.usunPocisk(pocisk, stage);
    }

    asteroidyKolizyjne.forEach((item) => {
      asteroidy.delete(item);
      app.stage.removeChild(item.graphic);

      item.wybuch().forEach((astero) => {
        app.stage.addChild(astero.graphic);
        asteroidy.add(astero);
      });
    });
  });
}

function testForAABB(bounds1, bounds2) {
  return (
    bounds1.x < bounds2.x + bounds2.width &&
    bounds1.x + bounds1.width > bounds2.x &&
    bounds1.y < bounds2.y + bounds2.height &&
    bounds1.y + bounds1.height > bounds2.y
  );
}

function asteroidyRestart(asteroidsSet, stage) {
  asteroidsSet.forEach((a) => {
    stage.removeChild(a.graphic);
  });
  asteroidsSet.clear();

  for (let index = 0; index < liczbaAsteroid; index++) {
    let startX = Math.floor((Math.random() * maxWidth) / 2 - maxWidth / 4);
    if (startX < 0) {
      startX = startX + maxWidth;
    }
    let startY = Math.floor((Math.random() * maxHeight) / 2 - maxHeight / 4);
    if (startY < 0) {
      startY = startY + maxHeight;
    }

    let speedX = Math.random() - 0.5;
    let speedY = Math.random() - 0.5;
    speedX += speedX > 0 ? 0.5 : -0.5;
    speedY += speedY > 0 ? 0.5 : -0.5;
    speedX = speedX * (liczbaAsteroid / 7);
    speedY = speedY * (liczbaAsteroid / 7);

    let size = 1 + Math.floor(Math.random() * 4);
    let a1 = new Asteroida(
      size,
      { x: startX, y: startY },
      { x: speedX, y: speedY },
      { width: maxWidth, height: maxHeight }
    );
    asteroidsSet.add(a1);
    stage.addChild(a1.graphic);
  }
}
*/
