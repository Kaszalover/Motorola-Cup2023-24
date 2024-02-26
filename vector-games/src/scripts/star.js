import * as PIXI from "pixi.js";

export class Star {
    #graphic;
    #position;
    #czasNaEkranie = 50


    constructor(arena) {
        this.#position = {
            x: 300,
            y: 300,
            //x: 800 + Math.floor(Math.random() * 50), y: Math.floor(Math.random() * 800)
        };


        this.arena = arena;
        this.buildGraphics();
    }



    buildGraphics() {
        const graphics = new PIXI.Graphics();
        graphics.lineStyle(2, 0xfeeb77, 1);
        graphics.moveTo(-30, 10);
        graphics.lineTo(-10, -5);
        graphics.lineTo(-20, -30);
        graphics.lineTo(0, -10);
        graphics.lineTo(20, -30);
        graphics.lineTo(10, -5);
        graphics.lineTo(30, 10);
        graphics.lineTo(8, 8);
        graphics.lineTo(0, 30);
        graphics.lineTo(-8, 8);
        graphics.lineTo(-30, 10);
        graphics.rotation = Math.PI;
        // graphics.visible = false;
        this.#graphic = graphics;
        this.#graphic.visible = false;
    }

    resetart() {
        this.#graphic.visible = true;
        this.#position = {
            x: 800 + Math.floor(Math.random() * 50), y: Math.floor(Math.random() * 800)
        };

    }

    move(stage) {
        if (!this.#graphic.visible) {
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

    }

    get graphic() {
        return this.#graphic;
    }

    set graphic(newGraphics) {
        this.#graphic = newGraphics;
    }

    get position() {
        return this.#position;
    }

    set position(newPosition) {
        this.#position = newPosition;
    }

    get isVisible() {
        return this.#graphic.visible;
    }


}

