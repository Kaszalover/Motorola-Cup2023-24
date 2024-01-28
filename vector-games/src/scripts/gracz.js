import * as PIXI from "pixi.js";
import { Pocisk } from "./pocisk";
import { sound } from '@pixi/sound';

sound.add('sound', 'assets/strzal.mp3');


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
  #reakcjaNaGaz = 0;
  #liczbaZyc = 3;
  #mojeZycia;
  #licznikNiesmiertelnosci = 0;


  constructor(arena) {
    this.#position = {
      x: arena.width / 2,
      y: arena.height / 2,
    };

    this.arena = arena;
    this.#graphic = new PIXI.Graphics();
    this.#graphicsOgen = new PIXI.Graphics();

    this.restart();

    let localKeyMap = this.#keyMap;


    document.addEventListener("keydown", (e) => {
      localKeyMap[e.key] = true;
    });

    document.addEventListener("keyup", (e) => {
      localKeyMap[e.key] = false;
    });

    this.#speed = { x: 0, y: 0 };
  }

  chwilowoNiesmiertelny(czas) {
    this.#licznikNiesmiertelnosci = czas;
  }

  dodajZycie() {
    if (this.#liczbaZyc >= 6) {
      return;
    }
    this.#liczbaZyc++;
    this.aktualizacjaSerduszek();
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
    this.#jestWybych = false;
    this.#pokazOgien = false;
    this.#czasNaladowania = 0;
    this.#licznikWybuchu = 0;
    this.buildGraphics(this.#graphic);
    this.buildGraphicsOgen(this.#graphicsOgen);
    this.#liczbaZyc = 3;
    if (this.#mojeZycia) {
      this.#mojeZycia.text = "♡♡♡";

    }
    this.visible = true;
    this.chwilowoNiesmiertelny(50);

  }

  go() {
    const maxSpeed = 6.0;
    this.#speed.x += -Math.sin(this.#graphic.rotation) * maxSpeed;
    this.#speed.y += Math.cos(this.#graphic.rotation) * maxSpeed;

    let aktualnaDlugosc = Math.sqrt(this.#speed.x * this.#speed.x + this.#speed.y * this.#speed.y);
    this.#speed.x = (maxSpeed / aktualnaDlugosc) * this.#speed.x;
    this.#speed.y = (maxSpeed / aktualnaDlugosc) * this.#speed.y;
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



  buildGraphicsOgen(graphics) {
    graphics.clear();
    graphics.lineStyle(2, 0xff0000, 1);
    graphics.moveTo(-12, -19);
    graphics.lineTo(0, -50);
    graphics.lineTo(12, -19);
    this.#graphicsOgen = graphics;

    graphics.rotation = Math.PI;
  }

  get graphicOgien() {
    return this.#graphicsOgen;
  }

  set graphicOgien(newGraphics) {
    this.#graphicsOgen = newGraphics;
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

  set zyciaText(text) {
    this.#mojeZycia = text;
  }

  set graphic(newGraphics) {
    this.#graphic = newGraphics;
  }



  wybuch() {
    this.#jestWybych = true;
    this.#liczbaZyc--;
    //console.log(`zycia: ${this.#liczbaZyc}`);
    this.aktualizacjaSerduszek();

  }

  // if (liczaZyc <= 6) {
  //   aktualizacjaSerduszek();
  // }
  aktualizacjaSerduszek() {
    sound.play('sound', { volume: 0.6, speed: 0.5, end: 0.5 });
    if (this.#liczbaZyc === 6) {
      this.#mojeZycia.text = "MAX LIFE";


    }
    if (this.#liczbaZyc === 5) {
      this.#mojeZycia.text = "♡♡♡♡♡";


    }
    if (this.#liczbaZyc === 4) {
      this.#mojeZycia.text = "♡♡♡♡";


    }
    if (this.#liczbaZyc === 3) {
      this.#mojeZycia.text = "♡♡♡";

    }


    if (this.#liczbaZyc === 2) {
      this.#mojeZycia.text = "♡♡";


    }
    if (this.#liczbaZyc === 1) {
      this.#mojeZycia.text = "♡";


    }
    if (this.#liczbaZyc === 0) {
      this.#mojeZycia.text = " ";


    }
    this.#mojeZycia.x = this.arena.width - this.#mojeZycia.getBounds().width - 10;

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


  get position() {
    return this.#position;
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
        this.#speed = { x: 0, y: 0 };

      }



      this.chwilowoNiesmiertelny(50);

    } else {

      if (this.jestNiesmiertelny) {
        this.#licznikNiesmiertelnosci--;
        this.#graphic.visible = (this.#licznikNiesmiertelnosci % 4) < 2;
      }
      this.#reakcjaNaGaz++;
      if (this.readKeyPress("ArrowUp") && (this.#reakcjaNaGaz % 4 === 0)) {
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
        sound.play('sound');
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
      this.#speed.x = this.#speed.x * 0.99;
      this.#speed.y = this.#speed.y * 0.99;
      this.#position.x += this.#speed.x;
      this.#position.y += this.#speed.y;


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

  get liczbaZyc() {
    return this.#liczbaZyc;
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
