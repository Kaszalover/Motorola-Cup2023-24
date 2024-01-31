import * as PIXI from "pixi.js";
import { Pocisk } from "./pocisk";

export class Gracz {
  #graphic;
  #tor;
  #currentSlot = 0;
  #keyMap = {};
  #keyPressCount = 0;
  #distance = 0;

  #graphicsOgen;
  #position;
  #pokazOgien;
  #speed;
  #jestWybych;
  #licznikWybuchu;
  #czasNaladowania;
  #pociski = new Set();
  #reakcjaNaGaz = 0;
  #liczbaZyc = 3;
  #mojeZycia;
  #licznikNiesmiertelnosci = 0;

  constructor(tor) {
    this.#tor = tor;
    this.#graphic = new PIXI.Graphics();
    this.restart();

    let localKeyMap = this.#keyMap;
    document.addEventListener("keydown", (e) => {
      localKeyMap[e.key] = true;
    });

    document.addEventListener("keyup", (e) => {
      localKeyMap[e.key] = false;
    });
  }

  chwilowoNiesmiertelny(czas) {
    this.#licznikNiesmiertelnosci = czas;
  }

  get jestNiesmiertelny() {
    return this.#licznikNiesmiertelnosci > 0;
  }

  readKeyPress(key) {
    if (this.#keyMap[key]) {
      return true;
    }
    return false;
  }

  restart() {
    this.buildGraphics(this.#graphic);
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

  get position() {
    return this.#position;
  }

  set position(newPosition) {
    this.#position = newPosition;
  }

  get graphic() {
    return this.#graphic;
  }

  get mamyZycia() {
    return this.#liczbaZyc > 0;
  }

  readKeyPress(key) {
    if (this.#keyMap[key]) {
      return true;
    }
    return false;
  }

  move(stage) {
    this.#distance += 0.05;
    if (this.#distance >= 10) {
      this.#distance = 0;
    }

    if (this.#currentSlot > this.#tor.slotCount - 1) {
      this.#currentSlot = 0;
    }

    if (this.readKeyPress("ArrowLeft")) {
      this.#keyPressCount++;
      if (this.#keyPressCount % 5 === 0) {
        this.#keyPressCount = 0;
        this.#currentSlot--;
        if (this.#currentSlot < 0) {
          this.#currentSlot = this.#tor.slotCount - 1;
        }
      }
    }
    if (this.readKeyPress("ArrowRight")) {
      this.#keyPressCount++;
      if (this.#keyPressCount % 5 === 0) {
        this.#keyPressCount = 0;
        this.#currentSlot++;
        if (this.#currentSlot > this.#tor.slotCount - 1) {
          this.#currentSlot = 0;
        }
      }
    }

    let position = this.#tor.getPosition(this.#currentSlot, this.#distance);
    let rotation = this.#tor.getRotation(this.#currentSlot);
    let scale = this.#tor.getScale(this.#currentSlot, this.#distance);

    this.#graphic.x = position.x;
    this.#graphic.y = position.y;
    this.#graphic.rotation = rotation;
    this.#graphic.scale.x = scale;
    this.#graphic.scale.y = scale;
  }

  set visible(isVisible) {
    this.#graphic.visible = isVisible;
  }
}
