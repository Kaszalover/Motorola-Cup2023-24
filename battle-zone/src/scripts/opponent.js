import * as PIXI from "pixi.js";
import { Pocisk } from "./pocisk";

export class Opponent {
  #graphics;
  #distance = 10;
  #tor;
  #currentSlot;
  #bullets = new Set();
  #score;

  constructor(tor) {
    this.#tor = tor;
    this.#graphics = new PIXI.Graphics();
    this.buildGraphics(this.#graphics);
    this.#currentSlot = Math.floor(this.#tor.slotCount * Math.random());
  }

  buildGraphics(graphics) {}

  move() {
    this.#currentSlot = this.#tor.validateSlot(this.#currentSlot);
    this.#bullets.forEach((b) => {
      b.move();
      if (b.exitedTrack) {
        this.#tor.stage.removeChild(b.graphics);
        this.#bullets.delete(b);
      }
    });
  }

  clearBullets() {
    this.#bullets.forEach((b) => {
      this.#tor.stage.removeChild(b.graphics);
    });
    this.#bullets.clear();

  }

  makeShot() {
    let pocisk = new Pocisk(this.#currentSlot, this.#tor, this.#distance, true);
    this.#bullets.add(pocisk);
    this.#tor.stage.addChild(pocisk.graphics);
    pocisk.move();
  }

  get tor() {
    return this.#tor;
  }

  get graphics() {
    return this.#graphics;
  }

  set score(value) {
    this.#score = value;
  }

  get score() {
    return this.#score;
  }

  get slot() {
    return this.#currentSlot;
  }

  set slot(value) {
    this.#currentSlot = value;
  }

  get distance() {
    return this.#distance;
  }

  set distance(value) {
    this.#distance = value;
  }

  get bullets() {
    return this.#bullets;
  }

  get isEnd() {
    return false;
  }

  get isOnSlot() {
    return true;
  }
}
