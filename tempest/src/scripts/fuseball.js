import * as PIXI from "pixi.js";
import { Opponent } from "./opponent";

export class Fuseball extends Opponent {
  #goForward = 20;
  #switchSlot = -1;
  #targetSlot;
  #direction = 0.1;
  constructor(tor) {
    super(tor);
    this.#targetSlot = this.slot;
  }

  buildGraphics(graphics) {
    graphics.lineStyle(1.2, 0xff0000, 2);
    graphics.moveTo(20, 20);
    graphics.lineTo(17, 18);
    graphics.lineTo(19, 10);
    graphics.lineTo(16, 7);
    graphics.lineTo(9, 8);
    graphics.lineTo(10, 5);
    graphics.lineStyle(1.2, 0xffff00, 2);
    graphics.moveTo(20, 20);
    graphics.lineTo(27, 16);
    graphics.lineTo(26, 7);
    graphics.lineTo(30, 6);
    graphics.lineTo(27, 4);
    graphics.lineTo(30, 2);
    graphics.lineStyle(1.2, 0x39ff14, 2);
    graphics.moveTo(20, 20);
    graphics.lineTo(25, 21);
    graphics.lineTo(26, 26);
    graphics.lineTo(31, 22);
    graphics.lineTo(34, 23);
    graphics.lineTo(36, 31);
    graphics.lineStyle(1.2, 0xff00ff, 2);
    graphics.moveTo(20, 20);
    graphics.lineTo(21, 26);
    graphics.lineTo(16, 29);
    graphics.lineTo(24, 32);
    graphics.lineTo(20, 34);
    graphics.lineTo(22, 36);
    graphics.lineStyle(1.2, 0x00ffff, 2);
    graphics.moveTo(20, 20);
    graphics.lineTo(12, 24);
    graphics.lineTo(13, 20);
    graphics.lineTo(9, 21);
    graphics.lineTo(7, 23);
    graphics.lineTo(8, 26);
    graphics.lineTo(5, 32);
  }

  move() {
    super.move();

    if (this.#switchSlot >= 0.00) {
      this.#switchSlot -= 0.01;
    }

    if (this.#switchSlot < 0.0 && this.slot != this.#targetSlot) {
      this.slot = this.#targetSlot;
      this.#goForward = 22;
      this.#direction = Math.random() > 0.2 ? 0.1 : -0.1;
    }

    if (this.#goForward >= 0) {
      this.#goForward--;
      if (this.distance > 0) {
        this.distance -= this.#direction;
        if (this.distance < 0.5) {
          this.distance = 0.5;
        }
        if (this.distance >= 10) {
          this.distance = 10;
        }
      }
    } else {
      if (this.#switchSlot < 0.0) {
        const direction = Math.random(); 
        this.#targetSlot = direction > 0.5 ? this.tor.nextLeftSlot(this.slot) : this.tor.nextRightSlot(this.slot);
        this.#switchSlot = 1.0;
        
         }
    }
    if (this.#goForward % 11 === 0) {
      this.makeShot();
    }

    let p1 = this.tor.getPosition(this.slot, this.distance);
    let p2 = this.tor.getPosition(this.#targetSlot, this.distance);
   
    



    let rotation = this.tor.getRotation(this.slot);
    let scale = this.tor.getScale(this.slot, this.distance);

    this.graphics.x = p1.x + (p2.x - p1.x) * (1 - this.#switchSlot);
    this.graphics.y = p1.y + (p2.y - p1.y) * (1 - this.#switchSlot);
    this.graphics.rotation = rotation + Math.PI;
    this.graphics.scale.x = scale * 2.2;
    this.graphics.scale.y = scale * 2.2;
  }

  get isOnSlot() {
    return (this.#switchSlot > 0.2) && (this.#switchSlot < 0.8);
  }
}
