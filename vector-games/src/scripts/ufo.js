import * as PIXI from "pixi.js";
import { Pocisk } from "./pocisk";

export class Ufo {
    #graphic;
    #position;
    #czasDoUruchomieniaUfo = 100;
    #zmianaPolorzenia = 1;
    #pociski = new Set();
    #czasNaladowania = 50


    constructor(arena) {
        this.#position = {
            x: 800 + Math.floor(Math.random() * 50), y: Math.floor(Math.random() * 800)
        }
        this.arena = arena;
        this.buildGraphics();
        this.wybuch();
        //this.#licznikWybuchu = 0;

    }



    buildGraphics() {
        // tu przenies tworzenie wektora
        //asteroida 1
        const graphics = new PIXI.Graphics();
        graphics.lineStyle(2, 0xffffff, 1);
        graphics.moveTo(27, 0);
        graphics.lineTo(47, 0);
        graphics.lineTo(55, 16);
        graphics.lineTo(76, 31);
        graphics.lineTo(55, 47);
        graphics.lineTo(20, 47);
        graphics.lineTo(0, 31);
        graphics.lineTo(20, 16);
        graphics.lineTo(27, 0);
        graphics.moveTo(20, 16);
        graphics.lineTo(55, 16);
        graphics.moveTo(0, 31);
        graphics.lineTo(76, 31);
       
        // graphics.visible = false;
        this.#graphic = graphics;
    }
    get wystrzelonePociski() {
        return this.#pociski;
    }

    get position() {
        return this.#position;
    }

    set position(newPosition) {
        this.#position = newPosition;
    }

    wybuch() {


        this.#graphic.visible = false;

        this.#czasDoUruchomieniaUfo = 500;
        // if (this.#czasDoUruchomieniaUfo > 0) {
        //     this.#graphic.clear();
        //     this.#graphic.lineStyle(2, 0xfeeb77, 1);
        //     this.graphic.moveTo(-30, 10);
        //     this.graphic.lineTo(-10, -5);
        //     this.graphic.lineTo(-20, -30);
        //     this.graphic.lineTo(0, -10);
        //     this.graphic.lineTo(20, -30);
        //     this.graphic.lineTo(10, -5);
        //     this.graphic.lineTo(30, 10);
        //     this.graphic.lineTo(10, 10);
        //     this.graphic.lineTo(0, 30);
        //     this.graphic.lineTo(10, -10);
        //     this.graphic.lineTo(30, 10);

        // }

        this.#zmianaPolorzenia++;
        this.#position.x = 800 + Math.floor(Math.random() * 50) + this.#zmianaPolorzenia;
        this.#position.y = Math.floor(Math.random() * 800) + this.#zmianaPolorzenia;

    }

    get jestWidoczne() {
        return this.#graphic.visible;
    }

    move(stage) {

        this.#pociski.forEach(element => {
            element.move();
            if (!element.czyMamEnergie) {
                stage.removeChild(element.graphic);
                this.#pociski.delete(element);
            }
        });


        this.#czasNaladowania--;
        if (this.#czasDoUruchomieniaUfo > 0) {
            this.#czasDoUruchomieniaUfo--;
            // if (this.#czasDoUruchomieniaUfo >= 0) {
            //     this.#graphic.clear();
            //     this.buildGraphics();
            // }
            return;
        }
        this.#graphic.visible = true;
        this.#position.x += -2;
        this.#position.y += -2;

        if (this.#position.x <= 700) {
            this.#position.x += -2;
            this.#position.y += 2.5;
            if (this.#position.x <= 400) {
                this.#position.x += -1.2;
                this.#position.y += -4;
                if (this.#position.x <= 50) {
                    this.#position.x += -1.2;
                    this.#position.y += 8;
                }
            }
        }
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

        if (this.jestWidoczne && this.#czasNaladowania < 0) {
            let rotation = Math.random() * Math.PI * 2;
            let pocisk = new Pocisk(
                {
                    x: this.#position.x,
                    y: this.#position.y,
                },
                {
                    x: -Math.sin(rotation) * 10,
                    y: Math.cos(rotation) * 10
                },
                { width: this.arena.width, height: this.arena.height }
            );
            stage.addChild(pocisk.graphic);
            this.#pociski.add(pocisk);
            this.#czasNaladowania = 50;
        }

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

    set graphic(newGraphics) {
        this.#graphic = newGraphics;
    }
}
