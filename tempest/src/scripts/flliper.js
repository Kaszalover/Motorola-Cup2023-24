import * as PIXI from "pixi.js";
import { Opponent } from "./opponent";
import { Pocisk } from "./pocisk";

export class Fllipper extends Opponent {
  constructor(tor, slot, distance) {
    super(tor);
    this.slot = slot;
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
    // graphics.setTransform(100, 100, 2, 2, 0, 0, 0, 0);
  }

  move() {
    super.move();

    this.distance -= 0.05;
    if (this.distance <= 0) {
      this.distance = 10;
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
