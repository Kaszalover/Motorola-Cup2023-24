import * as PIXI from "pixi.js";
import { Opponent } from "./opponent";

export class Fuseball extends Opponent {
  #goForward = 20;
  #switchSlot = -1;
  #targetSlot;
  #sourceSlot;
  #direction = 0.1;
  #rotation = 0;

  constructor(tor) {
    super(tor);
    this.#targetSlot = super.slot;
    this.#sourceSlot = super.slot;
    this.score = 250;
  }

  buildGraphics(graphics) {
    graphics.lineStyle(1.2, 0xff0000, 2);
    graphics.moveTo(0, 0);
    graphics.lineTo(-3, -2);
    graphics.lineTo(-1, -10);
    graphics.lineTo(-4, -13);
    graphics.lineTo(-11, -12);
    graphics.lineTo(-10, -15);

    graphics.lineStyle(1.2, 0xffff00, 2);
    graphics.moveTo(0, 0);
    graphics.lineTo(7, -4);
    graphics.lineTo(6, -13);
    graphics.lineTo(10, -14);
    graphics.lineTo(7, -16);
    graphics.lineTo(10, -18);

    graphics.lineStyle(1.2, 0x39ff14, 2);
    graphics.moveTo(0, 0);
    graphics.lineTo(5, 1);
    graphics.lineTo(6, 6);
    graphics.lineTo(11, 2);
    graphics.lineTo(14, 3);
    graphics.lineTo(16, 11);

    graphics.lineStyle(1.2, 0xff00ff, 2);
    graphics.moveTo(0, 0);
    graphics.lineTo(1, 6);
    graphics.lineTo(-4, 9);
    graphics.lineTo(4, 12);
    graphics.lineTo(0, 14);
    graphics.lineTo(2, 16);

    graphics.lineStyle(1.2, 0x00ffff, 2);
    graphics.moveTo(0, 0);
    graphics.lineTo(-8, 4);
    graphics.lineTo(-7, 0);
    graphics.lineTo(-11, 1);
    graphics.lineTo(-13, 3);
    graphics.lineTo(-12, 6);
    graphics.lineTo(-15, 12);
  }

  move() {
    super.move();

    if (this.#switchSlot >= 0.00) {
      this.#switchSlot -= 0.01;
    }

    if (this.#switchSlot < 0.0 && this.#sourceSlot != this.#targetSlot) {
      this.#sourceSlot = this.#targetSlot;
      this.#goForward = 22;
      this.#direction = Math.random() > 0.2 ? 0.1 : -0.1;
    }

    if (this.#goForward >= 0) {
      this.#goForward--;
      if (this.distance > 0) {
        this.distance -= this.#direction;
        if (this.distance < 0) {
          this.distance = 0;
        }
        if (this.distance >= 10) {
          this.distance = 10;
        }
      }
    } else {
      if (this.#switchSlot < 0.0) {
        const direction = Math.random();
        this.#targetSlot = direction > 0.5 ? this.tor.nextLeftSlot(this.#sourceSlot) : this.tor.nextRightSlot(this.#sourceSlot);
        this.#switchSlot = 1.0;

      }
    }


    let p1 = this.tor.getPosition(this.#sourceSlot, this.distance, true);
    let p2 = this.tor.getPosition(this.#targetSlot, this.distance, true);

    let rotation = this.tor.getRotation(this.#sourceSlot);
    let scale = this.tor.getScale(this.#sourceSlot, this.distance);

    this.#rotation += Math.PI / 3;
    this.#rotation = this.#rotation % (Math.PI * 2);
    this.graphics.x = p1.x + (p2.x - p1.x) * (1 - this.#switchSlot);
    this.graphics.y = p1.y + (p2.y - p1.y) * (1 - this.#switchSlot);
    this.graphics.rotation = rotation + this.#rotation;
    this.graphics.scale.x = scale * 2.2;
    this.graphics.scale.y = scale * 2.2;
  }

  get isOnSlot() {
    return (this.#switchSlot > 0.2) && (this.#switchSlot < 0.8);
  }

  get slot() {
    if (super.slot === -1) {
      return -1;
    }
    let correctSlot = this.#sourceSlot < this.#targetSlot ? this.#sourceSlot : this.#targetSlot;
    if (Math.abs(this.#sourceSlot - this.#targetSlot) === 1) {
      return correctSlot;
    }

    if (this.#sourceSlot - this.#targetSlot > 1) {
      return this.#targetSlot;
    }
    return this.#sourceSlot;

  }

  set slot(value) {
    super.slot = value;
  }
}
