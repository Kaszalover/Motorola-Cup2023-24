import * as PIXI from "pixi.js";

export class Asteroida {
  #graphic;
  #position;

  constructor(size, position, direction, arena) {
    this.scale = size / 4;
    this.#position = position;
    this.direction = direction;
    this.arena = arena;

    this.buildGraphics();
  }

  buildGraphics() {
    // tu przenies tworzenie wektora
    //asteroida 1
    const graphics = new PIXI.Graphics();

    graphics.lineStyle(2, 0xffffff, 1);
    graphics.moveTo(35, 0);
    graphics.lineTo(85, 0);
    graphics.lineTo(136, 33);
    graphics.lineTo(136, 49);
    graphics.lineTo(68, 84);
    graphics.lineTo(136, 102);
    graphics.lineTo(102, 136);
    graphics.lineTo(75, 117);
    graphics.lineTo(27, 136);
    graphics.lineTo(0, 84);
    graphics.lineTo(0, 33);
    graphics.lineTo(52, 33);
    graphics.lineTo(35, 0);

    this.graphic = graphics;
  }

  get position() {
    return this.#position;
  }

  set position(newPosition) {
    this.#position = newPosition;
  }

  move() {
    this.#position.x += this.direction.x;
    this.#position.y += this.direction.y;

    if (this.#position.x < -50) {
      this.#position.x = this.arena.width;
    }
    if (this.#position.y < -50) {
      this.#position.y = this.arena.height;
    }
    if (this.#position.x > this.arena.width) {
      this.#position.x = -50;
    }
    if (this.#position.y > this.arena.height) {
      this.#position.y = -50;
    }

    this.#graphic.x = this.#position.x;
    this.#graphic.y = this.#position.y;
  }

  get graphic() {
    return this.#graphic;
  }

  set graphic(newGraphics) {
    this.#graphic = newGraphics;
  }
}
