import * as PIXI from "pixi.js";
import { Opponent } from "./opponent";
import { Pocisk } from "./pocisk";

export class Fllipper extends Opponent {
  #switchSlot = -1;
  #targetSlot;
  #currentOrientation = 0;
  #goForward = 20;

  constructor(tor, slot, distance) {
    super(tor);
    this.slot = slot;
    this.#targetSlot = slot;
    this.distance = distance;
  }

  buildGraphics(graphics) {
    graphics.lineStyle(1.2, 0xff0000, 2);

    graphics.moveTo(5, 0);
    graphics.lineTo(40, 10);
    graphics.lineTo(22.5, 0);
    graphics.lineTo(40, -10);
    graphics.lineTo(-30, 10);
    graphics.lineTo(-12.5, 0);
    graphics.lineTo(-30, -10);
    graphics.lineTo(5, 0);
  }

  move() {
    super.move();
    if (this.#switchSlot >= 0.00) {
      this.#switchSlot -= 0.04;
    }

    if (this.#switchSlot < 0.0 && this.slot != this.#targetSlot) {
      this.slot = this.#targetSlot;
      this.#goForward = 22;
    }

    if (this.#goForward >= 0) {
      this.#goForward--;
      if (this.distance > 0) {
        this.distance -= 0.05;
      }
    } else {
      if (this.#switchSlot < 0.0) {
        const direction = Math.random(); 
        this.#targetSlot = direction > 0.5 ? this.tor.nextLeftSlot(this.slot) : this.tor.nextRightSlot(this.slot);
        this.#switchSlot = 1.0;
        this.#currentOrientation = (this.#currentOrientation + Math.PI) % (2 * Math.PI);
         }
    }
    if (this.#goForward % 11 === 0) {
      let pocisk = new Pocisk(this.slot, this.tor, this.distance, true);
      this.bullets.add(pocisk);
      this.tor.stage.addChild(pocisk.graphics);
    }

    let p1 = this.tor.getPosition(this.slot, this.distance);
    let p2 = this.tor.getPosition(this.#targetSlot, this.distance);
    let r1 = this.tor.getRotation(this.slot);
    let r2 = this.tor.getRotation(this.#targetSlot);
    let scale = this.tor.getScale(this.slot, this.distance);

    this.graphics.x = p1.x + (p2.x - p1.x) * (1 - this.#switchSlot);
    this.graphics.y = p1.y + (p2.y - p1.y) * (1 - this.#switchSlot);
    this.graphics.rotation = r1 + (r2 - r1) * (1 - this.#switchSlot) + this.#currentOrientation + (1 - this.#switchSlot) * Math.PI;
    //this.graphics.rotation = r1 + (r2 - r1 + Math.PI) * (1 - this.#switchSlot) + Math.PI;
    this.graphics.scale.x = scale * 1.5;
    this.graphics.scale.y = scale * 1.5;
  }

  get isOnSlot() {
    return (this.#switchSlot < 0.3) || (this.#switchSlot > 0.7);
  }
}
