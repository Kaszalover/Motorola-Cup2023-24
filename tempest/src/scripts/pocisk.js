import * as PIXI from "pixi.js";

export class Pocisk {
  #graphic;
  #slot;
  #distance = 0;
  #tor;

  constructor(slot, tor, distance) {
    this.#slot = slot;
    this.#tor = tor;
    this.#distance = distance;

    this.buildGraphicsPocisk();
  }

  buildGraphicsPocisk() {
    const graphics = new PIXI.Graphics();
    graphics.lineStyle(2, 0xfeeb77, 1);
    graphics.drawCircle(0, 0, 1);

    this.#graphic = graphics;
    //this.move();
  }

  get exitedTrack() {
    return this.#distance > 10;
  }

  move() {
    this.#slot = this.#tor.validateSlot(this.#slot);

    this.#distance += 0.05;
    let position = this.#tor.getPosition(this.#slot, this.#distance);
    let scale = this.#tor.getScale(this.#slot, this.#distance);
    this.#graphic.x = position.x;
    this.#graphic.y = position.y;
    this.#graphic.scale.x = scale * 2.2;
    this.#graphic.scale.y = scale * 2.2;
  }
  get graphics() {
    return this.#graphic;
  }

  set graphics(newGraphics) {
    this.#graphic = newGraphics;
  }

  get slot() {
    return this.#slot;
  }

  get distance() {
    return this.#distance;
  }
}
