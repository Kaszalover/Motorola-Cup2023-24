import * as PIXI from "pixi.js";

export class Gracz {
    #graphic;
    #graphicsOgen;
    #position;
    #pokazOgien;
    #speed;
    #keyMap = {};
    #jestWybych;
    #licznikWybuchu;
   

  constructor(arena) {
    this.#position = {
      x: arena.width / 2,
      y: arena.height / 2,
    };
    this.#jestWybych = false;
    this.arena = arena;
    this.buildGraphics(new PIXI.Graphics());
    this.buildGraphicsOgen();
    let mojaGrafika = this.#graphic;
    let me = this;
    this.#pokazOgien = false;
    this.#licznikWybuchu = 0;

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
    // graphics.lineTo(19 - 19, -30 - 19);
    // graphics.lineTo(9 - 19, 0 - 19);
    // graphics.line.color =  0xFF00FF;

    this.#graphic = graphics;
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

  move() {
    if (this.#jestWybych) {
      this.#graphic.clear();
      this.#licznikWybuchu++;
      this.#graphic.lineStyle(2, 0xfeeb77, 1);

      this.#graphic.moveTo(
        35 - this.#licznikWybuchu,
        -3 - this.#licznikWybuchu
      );
      this.#graphic.lineTo(
        30 - this.#licznikWybuchu,
        40 - this.#licznikWybuchu
      );
      this.#graphic.moveTo(41 + this.#licznikWybuchu, 5 - this.#licznikWybuchu);
      this.#graphic.lineTo(
        90 + this.#licznikWybuchu,
        37 - this.#licznikWybuchu
      );
      this.#graphic.moveTo(
        55 + this.#licznikWybuchu,
        20 + this.#licznikWybuchu
      );
      this.#graphic.lineTo(
        25 + this.#licznikWybuchu,
        55 + this.#licznikWybuchu
      );
      this.#graphic.lineStyle(3, 0xfeeb77, 1);
      this.#graphic.drawCircle(
        10 + this.#licznikWybuchu,
        5 + this.#licznikWybuchu,
        1
      );
      this.#graphic.drawCircle(
        65 - this.#licznikWybuchu,
        10 + this.#licznikWybuchu,
        1
      );
      this.#graphic.drawCircle(
        45 - this.#licznikWybuchu,
        40 - this.#licznikWybuchu,
        1
      );
      if (this.#licznikWybuchu > 50) {
        this.#jestWybych = false;
        this.arena = arena;
        this.buildGraphics(new PIXI.Graphics());
        this.buildGraphicsOgen();
        
        let mojaGrafika = this.#graphic;
        let me = this;
        this.#pokazOgien = false;
        this.#licznikWybuchu = 0;
        this.#graphicsOgen.rotation = Math.PI;
      }
    } else {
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
      if (this.readKeyPress(" ")) {
        this.#jestWybych = true;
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

  set graphic(newGraphics) {
    this.#graphic = newGraphics;
  }

  get wybucha() {
    return this.#jestWybych;
  }

  wybuch() {
    this.#jestWybych = true;
  }
    set position(newPosition) {
        this.#position = newPosition;
    }

    buildGraphicsOgen() {
        const graphics = new PIXI.Graphics();
        graphics.lineStyle(2, 0xFF0000, 1);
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

    move() {
        if (this.#jestWybych) {
           this.#graphic.clear();
           this.#licznikWybuchu++;
           this.#graphic.lineStyle(2, 0xFEEB77, 1);
           
           this.#graphic.moveTo(-5 - this.#licznikWybuchu ,-23 - this.#licznikWybuchu);
           this.#graphic.lineTo(-10 - this.#licznikWybuchu, 20 - this.#licznikWybuchu);
           this.#graphic.moveTo(-9 + this.#licznikWybuchu , -15 - this.#licznikWybuchu);
           this.#graphic.lineTo(50 + this.#licznikWybuchu, 17 - this.#licznikWybuchu);
           this.#graphic.moveTo(15 + this.#licznikWybuchu , 0 + this.#licznikWybuchu);
           this.#graphic.lineTo(-30 + this.#licznikWybuchu , -15 + this.#licznikWybuchu);
           this.#graphic.lineStyle(3, 0xFEEB77, 1);
           this.#graphic.drawCircle(-30 + this.#licznikWybuchu  , -25 + this.#licznikWybuchu , 1);
           this.#graphic.drawCircle(25 - this.#licznikWybuchu , -10 + this.#licznikWybuchu , 1);
           this.#graphic.drawCircle(5 - this.#licznikWybuchu , 20 - this.#licznikWybuchu , 1);
           if(this.#licznikWybuchu > 50) {
            this.#jestWybych = false;
            this.buildGraphics(this.#graphic);
            this.#licznikWybuchu = 0;
            this.#graphicsOgen.rotation = Math.PI;
           }

        } else {


            if (this.readKeyPress("ArrowUp")) {
                this.go();
                this.#pokazOgien = !this.#pokazOgien;
            }
            else (this.#pokazOgien = false)
            if (this.readKeyPress("ArrowLeft")) {
                this.#graphic.rotation += -0.2;
                this.#graphicsOgen.rotation += -0.2;
            }
            if (this.readKeyPress("ArrowRight")) {
                this.#graphic.rotation += 0.2;
                this.#graphicsOgen.rotation += 0.2;
            }
            if (this.readKeyPress(" ")) {
               this.#jestWybych = true;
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

    set graphic(newGraphics) {
        this.#graphic = newGraphics;
    }
}

//obracanie rakieta
// app.ticker.add(() => {
//   statek.rotation += 0.1;
// });
// statek.setTransform(300, 500);
// statek.line.color = 0xff00ff;
