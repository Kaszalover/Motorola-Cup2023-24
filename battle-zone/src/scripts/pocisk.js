import * as PIXI from "pixi.js";

export class Pocisk {
  #graphic;
  #slot;
  #distance = 0;
  #tor;
  #direction;
  #rotation = 0;

  constructor(slot, tor, distance, isOpponent) {
    this.#direction = isOpponent ? -0.07 : 0.05;
    this.#slot = slot;
    this.#tor = tor;
    this.#distance = distance;

    this.buildGraphicsPocisk();
  }

  buildGraphicsPocisk() {
    const graphics = new PIXI.Graphics();
    if(this.#direction < 0) {
      graphics.lineStyle(1.5 ,0xfeeb77 , 1);
    } else {
      graphics.lineStyle(1.5 , 0xFFFFFF, 1);
    }
    
    graphics.moveTo(0 , -5);
    graphics.lineTo(0 , -1);
    graphics.moveTo(0 , 5);
    graphics.lineTo(0 , 1);
    graphics.moveTo(-5 , 0);
    graphics.lineTo(-1 , 0);
    graphics.moveTo(5 , 0);
    graphics.lineTo(1 , 0);
    graphics.drawCircle(-3, -2, 0.5);
    graphics.drawCircle(-3, 3, 0.5);
    graphics.drawCircle(3, -3, 0.5);
    graphics.drawCircle(3, 3, 0.5);

    this.#graphic = graphics;
    //this.move();
  }

  get exitedTrack() {
    return this.#distance > 10 || this.#distance < 0;
  }

  move() {
    this.#rotation += 0.1;
    this.#slot = this.#tor.validateSlot(this.#slot);

    this.#distance += this.#direction;
    let position = this.#tor.getPosition(this.#slot, this.#distance);
    let scale = this.#tor.getScale(this.#slot, this.#distance);
    this.#graphic.x = position.x;
    this.#graphic.y = position.y;
    this.#graphic.scale.x = scale * 2.2;
    this.#graphic.scale.y = scale * 2.2;
    this.#graphic.rotation = this.#rotation;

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

  set slot(value) {
    this.#slot = value;
  }

  get distance() {
    return this.#distance;
  }
}
