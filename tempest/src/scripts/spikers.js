import { Opponent } from "./opponent";
import { Tankers } from "./tankers";
import { Pocisk } from "./pocisk";

export class Spikers extends Opponent {
  #direction = -0.05;
  #lastDistanceShot = 0;

  constructor(tor) {
    super(tor);
  }

  buildGraphics(graphics) {
    graphics.lineStyle(1.5, 0x39ff14, 2);
    graphics.moveTo(-10, 40);
    graphics.lineTo(10, 40);
    graphics.lineTo(20, 30);
    graphics.lineTo(20, 10);
    graphics.lineTo(10, 0);
    graphics.lineTo(-10, 0);
    graphics.lineTo(-20, 10);
    graphics.lineTo(-20, 30);
    graphics.lineTo(-10, 35);
    graphics.lineTo(5, 35);
    graphics.lineTo(15, 25);
    graphics.lineTo(12, 12);
    graphics.lineTo(5, 5);
    graphics.lineTo(-5, 5);
    graphics.lineTo(-13, 10);
    graphics.lineTo(-13, 20);
    graphics.lineTo(-5, 27);
    graphics.lineTo(0, 27);
    graphics.lineTo(4, 24);
    graphics.lineTo(4, 17);
    graphics.lineTo(0, 15);
    graphics.lineTo(-5, 15);
    graphics.lineTo(-7, 17);
    graphics.lineTo(-3, 20);
  }

  move() {
    super.move();
    
    this.distance += this.#direction;
    if (this.distance <= 1) {
      this.#direction = 0.05;
    }
    if ((this.#direction > 0) && (this.distance >= 12)) {
      this.tor.opponents.delete(this);
      this.tor.stage.removeChild(this.graphics);

      let t = new Tankers(this.tor, this.slot);
      this.tor.opponents.add(t);
      this.tor.stage.addChild(t.graphics);
    }

    let position = this.tor.getPosition(this.slot, this.distance);
    let rotation = this.tor.getRotation(this.slot);
    let scale = this.tor.getScale(this.slot, this.distance);

    this.graphics.x = position.x; 
    this.graphics.y = position.y;
    this.graphics.rotation = rotation + Math.PI;
    this.graphics.scale.x = scale * 2.2;
    this.graphics.scale.y = scale * 2.2;

    const net = this.tor.getNet(this.slot);
    if (net.distance - 1 == Math.floor(this.distance)) {
      net.increaseDistance();
    }

    if (Math.abs(this.distance - this.#lastDistanceShot) > 2) {
      this.#lastDistanceShot = this.distance;
      let pocisk = new Pocisk(this.slot, this.tor, this.distance, true);
      this.bullets.add(pocisk);
      this.tor.stage.addChild(pocisk.graphics);
    }
  }

}
