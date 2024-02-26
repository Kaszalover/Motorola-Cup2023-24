import * as PIXI from "pixi.js";
import { Asteroida } from "./asteroid";
import { Gracz } from "./gracz";
import { Ufo } from "./ufo";
import { Pocisk } from "./pocisk";
import { Wybuch } from "./wybuch";
import { AdvancedBloomFilter } from '@pixi/filter-advanced-bloom';
import { Container } from 'pixi.js';
import { Star } from "./star";

// const container = new Container();



import { sound } from '@pixi/sound';
sound.add('crash', 'assets/crash.mp3');
sound.add('podklad', 'assets/podklad.mp3');
sound.add('levelUp', 'assets/levelUp.mp3');


PIXI.Assets.addBundle("fonts", {
  "Dotrice Regular":
    "assets/Dotrice-Regular.woff",
});

const app = new PIXI.Application({ antialias: true, width: 800, height: 800 });
const maxHeight = 800;
const maxWidth = 800;
const punktyZaTrafienie = 10;

let stanGry = "menu";
let gameOverTimeout = 100;
let bonusZycia = 0;
let isUfoDead = false;

let filter = new AdvancedBloomFilter();
//filter.blur = 200;
filter.bloomScale = 1.4;
app.stage.filters = [filter];

let asteroidy = new Set();
let wybuchy = new Set();
let liczbaAsteroid = 5;
asteroidyRestart(asteroidy, app.stage);

let star = new Star({ width: maxWidth, height: maxHeight });
app.stage.addChild(star.graphic);


document.addEventListener("keyup", (e) => {
  if (stanGry !== "menu") {
    return;
  }
  if (e.key === " ") {
    e.stopPropagation();
    gracz.restart();
    asteroidyRestart(asteroidy, app.stage);

    mainTitleText.visible = false;
    playGameText.visible = false;
    stanGry = "gra";
  }
});

document.body.appendChild(app.view);

let gracz = new Gracz({ width: maxWidth, height: maxHeight });
app.stage.addChild(gracz.graphic);
app.stage.addChild(gracz.graphicOgien);
let zyciaText;
zyciaText = new PIXI.Text(
  "♡♡♡  ",
  new PIXI.TextStyle({
    fontFamily: "Dotrice Regular",
    fontSize: 50,
    fill: "#ffffff",
  })
)

zyciaText.y = 50;
zyciaText.x = maxWidth - zyciaText.getBounds().width - 30;
gracz.zyciaText = zyciaText;

let ufo = new Ufo({ width: maxWidth, height: maxHeight });
app.stage.addChild(ufo.graphic);






let score = 0;
let scoreText, mainTitleText, deadlessTitleText, gameOverText, playGameText;
PIXI.Assets.loadBundle("fonts").then(() => {
  scoreText = new PIXI.Text(
    "0000000",
    new PIXI.TextStyle({
      fontFamily: "Dotrice Regular",
      fontSize: 50,
      fill: "#ffffff",
    })
  );
  scoreText.y = 1;
  scoreText.x = maxWidth - scoreText.getBounds().width;

  mainTitleText = new PIXI.Text(
    "ASTEROIDS",
    new PIXI.TextStyle({
      fontFamily: "Dotrice Regular",
      fontSize: 110,
      fill: "#aaffff",
    })
  );
  mainTitleText.y = 200;
  mainTitleText.x = (maxWidth - mainTitleText.getBounds().width) / 2;

  deadlessTitleText = new PIXI.Text(
    "Player is deathless",
    new PIXI.TextStyle({
      fontFamily: "Dotrice Regular",
      fontSize: 50,
      fill: "#aaffff",
    })
  );
  deadlessTitleText.y = 300;
  deadlessTitleText.x = 50;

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
    "PLAY GAME",
    new PIXI.TextStyle({
      fontFamily: "Dotrice Regular",
      fontSize: 50,
      fill: "#aaffaa",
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
  app.stage.addChild(deadlessTitleText);

  sound.play('podklad', { loop: true, volume: 0.2, speed: 0.5 });

  app.ticker.add(() => {

    zyciaText.x = maxWidth - zyciaText.getBounds().width - 30;
    if (stanGry === "menu") {
      mainTitleText.visible = true;
      playGameText.visible = true;
      asteroidy.forEach((item) => {
        item.move();
      });
      star.graphic.visible = false;
      ufo.move(app.stage);
      gracz.visible = false;
      ufo.visible = false;
      deadlessTitleText.visible = false;
    }

    if (stanGry === "gra") {
      asteroidy.forEach((item) => {
        item.move();
      });
      wybuchy.forEach((item) => {
        item.move();
      });
      gracz.move(app.stage);
      ufo.move(app.stage);
      star.move(app.stage);

      sprawdzKolizjeGracza();
      sprawdzKolizjeUfo();
      sprawdzKolizjeUfoPocisk(app.stage);
      sprawdzKolizjePociski(app.stage);
      scoreText.text = score.toString().padStart(7, "0").slice(-7);
      if (!gracz.jestNiesmiertelny) {
        deadlessTitleText.visible = false;
      }
      if (bonusZycia + 10000 < score) {
        bonusZycia += 10000;
        gracz.dodajZycie();

      }
      if (gracz.mamyZycia === false) {
        stanGry = "over";
        gameOverTimeout = 100;
        liczbaAsteroid = 5;
        sound.play('crash', { speed: 0.5, end: 1, volume: 2 })
      }

      if (asteroidy.size === 0) {
        levelUp();
      }
    }
    if (stanGry == "over") {
      gameOverText.visible = true;
      asteroidy.forEach((item) => {
        item.move();
      });
      wybuchy.forEach((item) => {
        item.move();
      });
      star.graphic.visible = false;
      gracz.move(app.stage);
      ufo.move(app.stage);
      gameOverTimeout--;
      if (gameOverTimeout < 0) {
        gameOverText.visible = false;
        stanGry = "menu";
        score = 0;

      }
    }
  });
});



function levelUp() {
  liczbaAsteroid++;
  asteroidyRestart(asteroidy, app.stage);
  gracz.chwilowoNiesmiertelny(50);
  sound.play('levelUp', { end: 3 });
  if (liczbaAsteroid % 1 === 0) {
    star.resetart();
  }
}
function graczWybuch() {
  if (gracz.jestNiesmiertelny) {
    deadlessTitleText.visible = true;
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
      score += punktyZaTrafienie;
      asteroidyKolizyjne.push(item);
      sound.play('crash', { volume: 0.9, speed: 2 });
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
    let starBouds = star.graphic.getBounds(false);
    let asteroidyKolizyjne = [];
    asteroidy.forEach((item, index) => {
      let astroBounds = item.graphic.getBounds(false);
      if (testForAABB(pociskBounds, astroBounds)) {
        asteroidyKolizyjne.push(item);
        gracz.usunPocisk(pocisk, stage);
        score += 10;
        asteroidaWybuch(item);
        sound.play('crash', { volume: 0.1, speed: 2, end: 1.5 });
      }
    });

    if (ufo.jestWidoczne && testForAABB(pociskBounds, ufoBounds)) {
      isUfoDead = true;
      gracz.usunPocisk(pocisk, stage);
      score += 100;
      ufoWybuch();
      sound.play('crash', { volume: 0.1, speed: 2, end: 1.5 });

    }
    if (star.isVisible && testForAABB(pociskBounds, starBouds)) {
      gracz.usunPocisk(pocisk, stage);
      score += 1000;
      sound.play('crash', { volume: 0.1, speed: 2, end: 1.5 });
      star.graphic.visible = false;
      gracz.chwilowoNiesmiertelny(150);
      deadlessTitleText.visible = true;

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
  const w = new Wybuch({ x: ufo.position.x, y: ufo.position.y })
  app.stage.addChild(w.graphic)
  wybuchy.add(w);
  ufo.wybuch();

}

function asteroidaWybuch(asteroid) {
  const wastWyb = new Wybuch({ x: asteroid.position.x, y: asteroid.position.y })
  app.stage.addChild(wastWyb.graphic)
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
      sound.play('crash', { volume: 0.1, speed: 2, end: 1.5 });
    }
  });

  if (!gracz.jestNaScenie) {
    return;
  }

  let graczBounds = gracz.graphic.getBounds(false);
  if (testForAABB(ufoBounds, graczBounds)) {
    ufoWybuch();
    graczWybuch();
    isUfoDead = true;
    sound.play('crash', { volume: 0.9, speed: 2 });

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
        sound.play('crash', { volume: 0.1, speed: 2, end: 1.5 });
      }
    });
    if (ufo.jestWidoczne && testForAABB(graczBounds, ufoPociskBounds)) {
      graczWybuch();
      ufo.usunPocisk(pocisk, stage);
      sound.play('crash', { volume: 0.9, speed: 2 });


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
  if (bounds1.width > 6) {
    bounds1.pad(-2, 0);
  }
  if (bounds1.height > 6) {
    bounds1.pad(0, -2);
  }
  if (bounds2.width > 6) {
    bounds1.pad(-2, 0);
  }
  if (bounds2.height > 6) {
    bounds1.pad(0, -2);
  }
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
    let startX = Math.floor(Math.random() * (maxWidth) / 2 - (maxWidth) / 4);
    if (startX < 0) {
      startX = startX + maxWidth;
    }
    let startY = Math.floor(Math.random() * (maxHeight) / 2 - (maxHeight) / 4);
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


