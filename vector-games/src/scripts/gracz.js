import * as PIXI from "pixi.js";
import { Pocisk } from "./pocisk";

export class Gracz {
  #graphic;
  #graphicsOgen;
  #position;
  #pokazOgien;
  #speed;
  #keyMap = {};
  #jestWybych;
  #licznikWybuchu;
  #czasNaladowania;
  #pociski = new Set();
  #liczbaZyc = 3;

  constructor(arena) {
    this.#position = {
      x: arena.width / 2,
      y: arena.height / 2,
    };

    this.arena = arena;
    this.#graphic = new PIXI.Graphics();

    this.restart();

    let localKeyMap = this.#keyMap;

    document.addEventListener("keydown", (e) => {
      localKeyMap[e.key] = true;
    });

    document.addEventListener("keyup", (e) => {
      localKeyMap[e.key] = false;
    });

    this.#speed = 0;
  }

  readKeyPress(key) {
    if (this.#keyMap[key]) {
      //this.#keyMap[key] = false;
      return true;
    }
    return false;
  }

  restart() {
    this.#jestWybych = false;
    this.#pokazOgien = false;
    this.#czasNaladowania = 0;
    this.#licznikWybuchu = 0;
    this.buildGraphics(this.#graphic);
    this.buildGraphicsOgen();
    this.#liczbaZyc = 3;
    this.visible = true;
  }

  go() {
    this.#speed = 6;
  }

  buildGraphics(pixiGraphics) {
    const graphics = pixiGraphics;
    graphics.clear();

    graphics.lineStyle(2, 0xffffff, 1);
    graphics.moveTo(0 - 19, 0 - 29);
    graphics.lineTo(19 - 19, 58 - 29);
    graphics.lineTo(39 - 19, 0 - 29);
    graphics.moveTo(5 - 19, 12 - 29);
    graphics.lineTo(35 - 19, 12 - 29);
    graphics.moveTo(30 - 19, 0 - 19);
    graphics.rotation = Math.PI;
  }

  get position() {
    return this.#position;
  }

  set position(newPosition) {
    this.#position = newPosition;
  }

  buildGraphicsOgen() {
    const graphics = new PIXI.Graphics();
    graphics.lineStyle(2, 0xff0000, 1);
    graphics.moveTo(-12, -19);
    graphics.lineTo(0, -50);
    graphics.lineTo(12, -19);
    this.#graphicsOgen = graphics;

    graphics.rotation = Math.PI;
  }

  get position() {
    return this.#position;
  }

  set position(newPosition) {
    this.#position = newPosition;
  }

  get graphic() {
    return this.#graphic;
  }

  get graphicOgien() {
    return this.#graphicsOgen;
  }

  set graphicOgien(newGraphics) {
    this.#graphicsOgen = newGraphics;
  }

  set graphic(newGraphics) {
    this.#graphic = newGraphics;
  }

  get jestNaScenie() {
    if (this.#jestWybych) {
      return false;
    }
    return true;
  }

  get graphic() {
    return this.#graphic;
  }

  set graphic(newGraphics) {
    this.#graphic = newGraphics;
  }

  wybuch() {
    this.#jestWybych = true;
    this.#liczbaZyc--;
  }

  get wybucha() {
    return this.#jestWybych;
  }

  get mamyZycia() {
    return this.#liczbaZyc > 0;
  }
  set position(newPosition) {
    this.#position = newPosition;
  }

  buildGraphicsOgen() {
    const graphics = new PIXI.Graphics();
    graphics.lineStyle(2, 0xff0000, 1);
    graphics.moveTo(-12, -19);
    graphics.lineTo(0, -50);
    graphics.lineTo(12, -19);
    this.#graphicsOgen = graphics;

    graphics.rotation = Math.PI;
  }

  get position() {
    return this.#position;
  }

  set position(newPosition) {
    this.#position = newPosition;
  }

  get wystrzelonePociski() {
    return this.#pociski;
  }

  move(stage) {
    if (this.#jestWybych) {
      this.#graphic.clear();
      this.#pokazOgien = false;
      this.#graphicsOgen.visible = this.#pokazOgien;
      this.#licznikWybuchu++;
      this.#graphic.lineStyle(2, 0xfeeb77, 1);

      this.#graphic.moveTo(
        -5 - this.#licznikWybuchu,
        -23 - this.#licznikWybuchu
      );
      this.#graphic.lineTo(
        -10 - this.#licznikWybuchu,
        20 - this.#licznikWybuchu
      );
      this.#graphic.moveTo(
        -9 + this.#licznikWybuchu,
        -15 - this.#licznikWybuchu
      );
      this.#graphic.lineTo(
        50 + this.#licznikWybuchu,
        17 - this.#licznikWybuchu
      );
      this.#graphic.moveTo(15 + this.#licznikWybuchu, 0 + this.#licznikWybuchu);
      this.#graphic.lineTo(
        -30 + this.#licznikWybuchu,
        -15 + this.#licznikWybuchu
      );
      this.#graphic.lineStyle(3, 0xfeeb77, 1);
      this.#graphic.drawCircle(
        -30 + this.#licznikWybuchu,
        -25 + this.#licznikWybuchu,
        1
      );
      this.#graphic.drawCircle(
        25 - this.#licznikWybuchu,
        -10 + this.#licznikWybuchu,
        1
      );
      this.#graphic.drawCircle(
        5 - this.#licznikWybuchu,
        20 - this.#licznikWybuchu,
        1
      );
      if (this.#licznikWybuchu > 50) {
        this.#graphic.clear();
      }
      if (this.#licznikWybuchu > 100) {
        if (this.#liczbaZyc <= 0) {
          return;
        }
        this.#jestWybych = false;
        this.buildGraphics(this.#graphic);
        this.#licznikWybuchu = 0;
        this.#graphicsOgen.rotation = Math.PI;
        this.#position = {
          x: this.arena.width / 2,
          y: this.arena.height / 2,
        };
        this.#graphic.x = this.#position.x;
        this.#graphic.y = this.#position.y;

        this.#graphicsOgen.x = this.#position.x;
        this.#graphicsOgen.y = this.#position.y;
        this.#speed = 0;
      }
    } else {
      if (this.#liczbaZyc <= 0) {
        return;
      }
      if (this.readKeyPress("ArrowUp")) {
        this.go();
        this.#pokazOgien = !this.#pokazOgien;
      } else this.#pokazOgien = false;
      if (this.readKeyPress("ArrowLeft")) {
        this.#graphic.rotation += -0.2;
        this.#graphicsOgen.rotation += -0.2;
      }
      if (this.readKeyPress("ArrowRight")) {
        this.#graphic.rotation += 0.2;
        this.#graphicsOgen.rotation += 0.2;
      }
      this.#czasNaladowania--;
      if (this.readKeyPress(" ") && this.#czasNaladowania < 0) {
        this.#czasNaladowania = 10;
        let pocisk = new Pocisk(
          {
            x: this.#position.x,
            y: this.#position.y,
          },
          {
            x: -Math.sin(this.#graphic.rotation) * 10,
            y: Math.cos(this.#graphic.rotation) * 10,
          },
          { width: this.arena.width, height: this.arena.height }
        );
        stage.addChild(pocisk.graphic);
        this.#pociski.add(pocisk);
      }

      this.#position.x -= Math.sin(this.#graphic.rotation) * this.#speed;
      this.#position.y += Math.cos(this.#graphic.rotation) * this.#speed;
      this.#speed = this.#speed * 0.95;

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

      this.#graphicsOgen.x = this.#position.x;
      this.#graphicsOgen.y = this.#position.y;
      this.#graphicsOgen.visible = this.#pokazOgien;
    }
    this.#pociski.forEach((element) => {
      element.move();
      if (!element.czyMamEnergie) {
        stage.removeChild(element.graphic);
        this.#pociski.delete(element);
      }
    });
  }

  usunPocisk(pocisk, stage) {
    if (!this.#pociski.has(pocisk)) {
      return;
    }

    stage.removeChild(pocisk.graphic);
    this.#pociski.delete(pocisk);
  }

  get graphic() {
    return this.#graphic;
  }

  get graphicOgien() {
    return this.#graphicsOgen;
  }

  set graphicOgien(newGraphics) {
    this.#graphicsOgen = newGraphics;
  }

  set graphic(newGraphics) {
    this.#graphic = newGraphics;
  }

  get graphic() {
    return this.#graphic;
  }

  get currentPosition() {
    return { x: this.#position.x, y: this.#position.y };
  }

  set graphic(newGraphics) {
    this.#graphic = newGraphics;
  }

  set visible(isVisible) {
    this.#graphic.visible = isVisible;
    this.#graphicsOgen.visible = isVisible;
  }
}
