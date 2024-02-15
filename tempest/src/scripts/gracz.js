import * as PIXI from "pixi.js";
import { Pocisk } from "./pocisk";

export class Gracz {
  #graphic;
  #tor;
  #currentSlot = 0;
  #keyMap = {};
  #keyPressCount = 0;
  #distance = 0;
  #bullets = new Set();
  #lodeTimer;
  #move = 0;
  #liveNumber = 3;
  #deathlessCount = 0;
  #livesText;

  constructor(tor, livesText) {
    this.#tor = tor;
    this.#graphic = new PIXI.Graphics();
    this.restart();
    this.#lodeTimer = 0;
    this.#livesText = livesText;

    let localKeyMap = this.#keyMap;
    document.addEventListener("keydown", (e) => {
      localKeyMap[e.key] = true;
    });

    document.addEventListener("keyup", (e) => {
      localKeyMap[e.key] = false;
    });
  }

  restart() {
    this.buildGraphics(this.#graphic);
  }

  buildGraphics(pixiGraphics) {
    const graphics = pixiGraphics;
    graphics.clear();
    graphics.lineStyle(0.5, 0xffff00, 2);
    graphics.moveTo(0.5, 5.5);
    graphics.lineTo(15, 0);
    graphics.lineTo(4, -9);
    graphics.lineTo(20, 0);
    graphics.lineTo(0, 10);
    graphics.lineTo(-20, 0);
    graphics.lineTo(-5, -9);
    graphics.lineTo(-10, 0);
    graphics.lineTo(0.5, 5.5);

    graphics.rotation = Math.PI;
  }

  get graphic() {
    return this.#graphic;
  }
  initLives() {
    this.#liveNumber = 3;
    this.updateHearts()
  }


  updateHearts() {

    if (this.#liveNumber === 6) {
      this.#livesText.text = "MAX LIFE";


    }
    if (this.#liveNumber === 5) {
      this.#livesText.text = "♡♡♡♡♡";


    }
    if (this.#liveNumber === 4) {
      this.#livesText.text = "♡♡♡♡";
    }

    if (this.#liveNumber === 3) {
      this.#livesText.text = "♡♡♡";
    }

    if (this.#liveNumber === 2) {
      this.#livesText.text = "♡♡";
    }

    if (this.#liveNumber === 1) {
      this.#livesText.text = "♡";
    }

    if (this.#liveNumber === 0) {
      this.#livesText.text = " ";
    }
  }



  get hasLives() {
    return this.#liveNumber > 0;
  }

  get liveNumber() {
    return this.#liveNumber;
  }

  oneLiveDeath() {
    if (this.hasLives) {
      this.#liveNumber--;
      this.#deathlessCount = 50;
    }
    this.updateHearts()
  }

  get isDeathless() {
    if (this.#deathlessCount > 0) {
      console.log("niesmierelny");

    }
    return this.#deathlessCount > 0;
  }

  readKeyPress(key) {
    this.#keyPressCount++;
    if (this.#keyPressCount % 5 === 0) {
      this.#keyPressCount = 0;
      if (this.#keyMap[key]) {
        return true;
      }
    }
    return false;
  }

  move(stage) {
    if (this.#deathlessCount > 0) {
      this.#graphic.visible = false;
      this.#deathlessCount--;
      this.moveBullets(stage);
      return;
    }

    //this.#distance += 0.05;
    if (this.#distance >= 10) {
      this.#distance = 0;
    }

    this.#move += 0.1;
    if (this.#move > Math.PI / 3) {
      this.#move = - Math.PI / 3;
    }

    this.#currentSlot = this.#tor.validateSlot(this.#currentSlot);

    if (this.readKeyPress("ArrowLeft")) {
      this.#currentSlot = this.#tor.nextLeftSlot(this.#currentSlot);
    }
    if (this.readKeyPress("ArrowRight")) {
      this.#currentSlot = this.#tor.nextRightSlot(this.#currentSlot);
    }
    this.#tor.currentSlot = this.#currentSlot;
    this.#lodeTimer--;
    if (this.readKeyPress(" ") && this.#lodeTimer < 0) {
      let pocisk = new Pocisk(this.#currentSlot, this.#tor, 0);
      stage.addChild(pocisk.graphics);
      this.#bullets.add(pocisk);

      pocisk = new Pocisk(this.#currentSlot, this.#tor, 0.2);
      stage.addChild(pocisk.graphics);
      this.#bullets.add(pocisk);

      pocisk = new Pocisk(this.#currentSlot, this.#tor, 0.4);
      stage.addChild(pocisk.graphics);
      this.#bullets.add(pocisk);
      this.#lodeTimer = 10;
    }

    let position = this.#tor.getPosition(this.#currentSlot, this.#distance + (this.#tor.calculateDistance(this.#tor.far)));
    let rotation = this.#tor.getRotation(this.#currentSlot);
    let scale = this.#tor.getScale(this.#currentSlot, this.#distance);

    this.#graphic.x = position.x;
    this.#graphic.y = position.y;
    this.#graphic.rotation = rotation + Math.PI;
    this.#graphic.scale.x = scale * 2.2;
    this.#graphic.scale.y = scale * 2.2;

    this.moveBullets(stage);
  }

  moveBullets(stage) {
    this.#bullets.forEach((element) => {
      element.move();
      if (element.exitedTrack) {
        stage.removeChild(element.graphics);
        this.#bullets.delete(element);
      }
    });
  }

  set visible(isVisible) {
    this.#graphic.visible = isVisible;
  }

  get bullets() {
    return this.#bullets;
  }

  clearBullets() {
    this.#bullets.forEach((b) => {
      this.#tor.stage.removeChild(b.graphics);
    });
    this.#bullets.clear();
  }

  get slot() {
    return this.#currentSlot;
  }

  get distance() {
    return this.#distance;
  }
}
