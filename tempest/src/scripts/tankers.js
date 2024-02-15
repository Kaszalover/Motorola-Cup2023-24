import * as PIXI from "pixi.js";
import { Opponent } from "./opponent";

export class Tankers extends Opponent {
  #lastDistanceShot;

  constructor(tor, slot) {
    super(tor);
    if (slot >= 0) {
      this.slot = slot;
    }
    this.#lastDistanceShot = this.distance;
    this.score = 100;
  }

  buildGraphics(graphics) {
    graphics.lineStyle(1.5, 0xff00ff, 2);
    graphics.moveTo(0, -20);
    graphics.lineTo(20, 0);
    graphics.lineTo(0, 20);
    graphics.lineTo(-20, 0);
    graphics.lineTo(0, -20);
    graphics.lineTo(0, -5);
    graphics.lineTo(5, 0);
    graphics.lineTo(0, 5);
    graphics.lineTo(-5, 0);
    graphics.lineTo(0, -5);
    graphics.moveTo(5, 0);
    graphics.lineTo(17.7, 0);
    graphics.lineTo(0, 5);
    graphics.lineTo(0, 17.7);
    graphics.lineTo(-5, 0);
    graphics.lineTo(-17.7, 0);
    graphics.lineTo(0, -5);
    graphics.moveTo(0, -20);
    graphics.lineTo(5, 0);
  }

  get isEnd() {
    return this.distance <= 0.5;
  }

  move() {
    super.move();
    if (this.isEnd) {
      return;
    }
    this.distance -= 0.02;

    if (Math.abs(this.distance - this.#lastDistanceShot) > 3) {
      this.#lastDistanceShot = this.distance;
      this.makeShot();
    }

    let position = this.tor.getPosition(this.slot, this.distance);
    let rotation = this.tor.getRotation(this.slot);
    let scale = this.tor.getScale(this.slot, this.distance);

    this.graphics.x = position.x;
    this.graphics.y = position.y;
    this.graphics.rotation = rotation + Math.PI;
    this.graphics.scale.x = scale * 2.2;
    this.graphics.scale.y = scale * 2.2;
  }
}
