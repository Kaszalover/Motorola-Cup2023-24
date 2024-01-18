import * as PIXI from "pixi.js";
import { Asteroida } from "./asteroid";
import { Gracz } from "./gracz";
import { Ufo } from "./ufo";
import { Pocisk } from "./pocisk";
import { Wybuch } from "./wybuch";

PIXI.Assets.addBundle("fonts", {
  "Dotrice Regular":
    "https://pixijs.com/assets/webfont-loader/Dotrice-Regular.woff",
});

const app = new PIXI.Application({ antialias: true, width: 800, height: 800 });
const maxHeight = 800;
const minHeight = -100;
const maxWidth = 800;
const minWidth = -100;
document.body.appendChild(app.view);

let gracz = new Gracz({ width: maxWidth, height: maxHeight });
app.stage.addChild(gracz.graphic);
app.stage.addChild(gracz.graphicOgien);

let ufo = new Ufo({ width: maxWidth, height: maxHeight });
app.stage.addChild(ufo.graphic);

let wybuch = new Wybuch({ x: maxWidth / 2, y: maxHeight / 2 });




let asteroidy = new Set();
let wybuchy = new Set();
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
  asteroidy.add(a1);
  app.stage.addChild(a1.graphic);
}
let score = 0;
let scoreText;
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

  app.stage.addChild(scoreText);

  app.ticker.add(() => {
    asteroidy.forEach((item, index) => {
      item.move();
    });
    wybuchy.forEach((item, index) => {
      item.move();
    });
    gracz.move(app.stage);
    ufo.move(app.stage);
    wybuch.move();
    //a2.move();
    //a3.move();
    //a4.move();
    sprawdzKolizjeGracza();
    sprawdzKolizjePociski(app.stage);
    sprawdzKolizjeUfo();
    sprawdzKolizjeUfoPocisk(app.stage);
    scoreText.text = score.toString().padStart(7, "0").slice(-7);
    //scoreText.updateText(true);
  });
});

function sprawdzKolizjeGracza() {
  if (!gracz.jestNaScenie) {
    return;
  }
  let graczBounds = gracz.graphic.getBounds(false);
  let asteroidyKolizyjne = [];
  asteroidy.forEach((item, index) => {
    let astroBounds = item.graphic.getBounds(false);
    if (testForAABB(graczBounds, astroBounds)) {
      gracz.wybuch();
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
  const w = new Wybuch({ x: ufo.position.x, y: ufo.position.y })
  app.stage.addChild(w.graphic)
  wybuchy.add(w);
  ufo.wybuch();

}

function asteroidaWybuch(asteroid) {
  const wastWyb = new Wybuch({ x: asteroid.position.x, y: asteroid.position.y })
  app.stage.addChild(wastWyb .graphic)
  wybuchy.add(wastWyb );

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
    gracz.wybuch();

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
      gracz.wybuch();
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

