import * as PIXI from "pixi.js";

export class Gracz {
    #graphic;
    #position;
    #speed;
    #graphicsOgen

    constructor(arena) {
        this.#position = {
            x: arena.width / 2, y: arena.height / 2
        };
        this.arena = arena;
        this.buildGraphics();
        this.buildGraphicsOgen();
        let mojaGrafika = this.#graphic;
        let mojOgien = this.#graphicsOgen;
        let me = this;
        document.addEventListener('keydown', function (event) {
            if (event.keyCode == 37) {
                mojaGrafika.rotation += -0.2;
            }

            if (event.keyCode == 38) {
                me.go();
                mojOgien.line.color = 0xFF00FF;
            }

            if (event.keyCode == 39) {
                mojaGrafika.rotation += 0.2;
            }
        });
        this.#speed = 0;
    }

    go() { this.#speed = 6; }

    buildGraphics() {

        const graphics = new PIXI.Graphics();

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

    buildGraphicsOgen() {
        const graphics = new PIXI.Graphics();
        graphics.lineStyle(2, 0x0000FF, 1);
        graphics.lineTo(19 - 19, -30 - 19);
        graphics.lineTo(9 - 19, 0 - 19);
        this.#graphicsOgen = graphics;
    }

    get position() {
        return this.#position;
    }

    set position(newPosition) {
        this.#position = newPosition;
    }

    move() {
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
}








//obracanie rakieta
// app.ticker.add(() => {
//   statek.rotation += 0.1;
// });
// statek.setTransform(300, 500);
// statek.line.color = 0xff00ff;
