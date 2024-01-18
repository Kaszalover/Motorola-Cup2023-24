import * as PIXI from "pixi.js";



export class Asteroida {
  #graphic;
  #position;

  constructor(size, position, direction, arena) {
    this.size = size;
    this.#position = position;
    this.direction = direction;
    this.arena = arena;

    const variant = Math.floor(Math.random() * 4);
    switch (variant) {
      case 0:
        this.buildGraphicsA();
        break;
      case 1:
        this.buildGraphicsB();
        break;
      case 2:
        this.buildGraphicsC();
        break;
      case 3:
        this.buildGraphicsD();
        break;
    }
    this.#graphic.scale.x = this.#graphic.scale.x * (this.size / 4);
    this.#graphic.scale.y = this.#graphic.scale.y * (this.size / 4);

    this.#graphic.x = this.#position.x;
    this.#graphic.y = this.#position.y;
  }

  buildGraphicsA() {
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

    this.#graphic = graphics;
  }

  buildGraphicsB() {
    // tu przenies tworzenie wektora
    //asteroida 2
    const graphics = new PIXI.Graphics();
    graphics.lineStyle(1, 0xffffff, 1);
    graphics.moveTo(22, 0);
    graphics.lineTo(34, 10);
    graphics.lineTo(52, 0);
    graphics.lineTo(69, 17);
    graphics.lineTo(49, 26);
    graphics.lineTo(69, 42);
    graphics.lineTo(48, 69);
    graphics.lineTo(25, 59);
    graphics.lineTo(18, 69);
    graphics.lineTo(0, 51);
    graphics.lineTo(10, 35);
    graphics.lineTo(0, 17);
    graphics.lineTo(22, 0);
    graphics.scale.x = 2;
    graphics.scale.y = 2;
    this.#graphic = graphics;
  }

  buildGraphicsC() {
    // tu przenies tworzenie wektora
    //asteroida 3
    const graphics = new PIXI.Graphics();
    graphics.lineStyle(1, 0xffffff, 1);
    graphics.moveTo(26, 0);
    graphics.lineTo(52, 0);
    graphics.lineTo(69, 23);
    graphics.lineTo(69, 38);
    graphics.lineTo(44, 69);
    graphics.lineTo(26, 69);
    graphics.lineTo(30, 38);
    graphics.lineTo(13, 69);
    graphics.lineTo(0, 42);
    graphics.lineTo(17, 33);
    graphics.lineTo(0, 26);
    graphics.lineTo(26, 0);
    graphics.scale.x = 2;
    graphics.scale.y = 2;
    this.#graphic = graphics;
  }

  buildGraphicsD() {
    // tu przenies tworzenie wektora
    //asteroida 4
    const graphics = new PIXI.Graphics();
    graphics.lineStyle(0.5, 0xffffff, 1);
    graphics.moveTo(8, 0);
    graphics.lineTo(17, 8);
    graphics.lineTo(26, 0);
    graphics.lineTo(35, 7);
    graphics.lineTo(30, 16);
    graphics.lineTo(34, 26);
    graphics.lineTo(23, 35);
    graphics.lineTo(6, 35);
    graphics.lineTo(0, 30);
    graphics.lineTo(0, 8);
    graphics.lineTo(8, 0);
    graphics.scale.x = 4;
    graphics.scale.y = 4;
    this.#graphic = graphics;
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

    if (this.#position.x < -100) {
      this.#position.x = this.arena.width;
    }
    if (this.#position.y < -100) {
      this.#position.y = this.arena.height;
    }
    if (this.#position.x > this.arena.width) {
      this.#position.x = -100;
    }
    if (this.#position.y > this.arena.height) {
      this.#position.y = -100;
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

  wybuch() {
    let asteroidy = [];
    if (this.size == 1) {
      return asteroidy;
    }

    this.size--;

    let a = new Asteroida(
      this.size,
      {
        x: this.#position.x,
        y: this.#position.y,
      },
      {
        x: this.direction.y,
        y: this.direction.x,
      },
      this.arena
    );
    asteroidy.push(a);
    a = new Asteroida(
      this.size,
      {
        x: this.#position.x,
        y: this.#position.y,
      },

      {
        x: -this.direction.y,
        y: -this.direction.x,
      },
      this.arena
    );
    asteroidy.push(a);
    return asteroidy;
  }
}
