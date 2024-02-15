import * as PIXI from "pixi.js";
import { Tor } from "./tor";

export class Wybuch {
    #graphics;
    #energia
    #tor;
    #currentSlot;
    #distance = 10;
    #wielkoscWybuchu = 5;



    constructor(tor, slot, distance, isPlayer) {
        const graphics = new PIXI.Graphics();
        this.#graphics = graphics;
        this.#graphics.visible = false;
        this.#tor = tor;
        this.#currentSlot = slot;
        this.#distance = distance;
        this.move();
        if (isPlayer) {
            this.buildPlayerExplosion();
            this.#wielkoscWybuchu = 3;
        } else {
            this.buildGraphics();
        }


    }

    buildPlayerExplosion() {
        this.#graphics.lineStyle(1, 0xfeeb77, 1);
        this.#graphics.moveTo(-30, 10);
        this.#graphics.lineTo(-10, 10);
        this.#graphics.lineTo(-20, 20);
        this.#graphics.lineTo(0, 18);
        this.#graphics.lineTo(10, 40);
        this.#graphics.lineTo(13, 15);
        this.#graphics.lineTo(30, 20);
        this.#graphics.lineTo(15, 0);
        this.#graphics.lineTo(30, -10);
        this.#graphics.lineTo(15, -15);
        this.#graphics.lineTo(20, -30);
        this.#graphics.lineTo(0, -10);
        this.#graphics.lineTo(-5, -25);
        this.#graphics.lineTo(-10, -10);
        this.#graphics.lineTo(-20, -20);
        this.#graphics.lineTo(-13, -1);
        this.#graphics.lineTo(-30, 10);

        this.#graphics.moveTo(-30 * 2, 10 * 2);
        this.#graphics.lineTo(-10 * 2, 10 * 2);
        this.#graphics.lineTo(-20 * 2, 20 * 2);
        this.#graphics.lineTo(0 * 2, 18 * 2);
        this.#graphics.lineTo(10 * 2, 40 * 2);
        this.#graphics.lineTo(13 * 2, 15 * 2);
        this.#graphics.lineTo(30 * 2, 20 * 2);
        this.#graphics.lineTo(15 * 2, 0 * 2);
        this.#graphics.lineTo(30 * 2, -10 * 2);
        this.#graphics.lineTo(15 * 2, -15 * 2);
        this.#graphics.lineTo(20 * 2, -30 * 2);
        this.#graphics.lineTo(0 * 2, -10 * 2);
        this.#graphics.lineTo(-5 * 2, -25 * 2);
        this.#graphics.lineTo(-10 * 2, -10 * 2);
        this.#graphics.lineTo(-20 * 2, -20 * 2);
        this.#graphics.lineTo(-13 * 2, -1 * 2);
        this.#graphics.lineTo(-30 * 2, 10 * 2);

        this.#graphics.moveTo(-30 * 3, 10 * 3);
        this.#graphics.lineTo(-10 * 3, 10 * 3);
        this.#graphics.lineTo(-20 * 3, 20 * 3);
        this.#graphics.lineTo(0 * 3, 18 * 3);
        this.#graphics.lineTo(10 * 3, 40 * 3);
        this.#graphics.lineTo(13 * 3, 15 * 3);
        this.#graphics.lineTo(30 * 3, 20 * 3);
        this.#graphics.lineTo(15 * 3, 0 * 3);
        this.#graphics.lineTo(30 * 3, -10 * 3);
        this.#graphics.lineTo(15 * 3, -15 * 3);
        this.#graphics.lineTo(20 * 3, -30 * 3);
        this.#graphics.lineTo(0 * 3, -10 * 3);
        this.#graphics.lineTo(-5 * 3, -25 * 3);
        this.#graphics.lineTo(-10 * 3, -10 * 3);
        this.#graphics.lineTo(-20 * 3, -20 * 3);
        this.#graphics.lineTo(-13 * 3, -1 * 3);
        this.#graphics.lineTo(-30 * 3, 10 * 3);


    }

    buildGraphics() {
        this.#graphics.lineStyle(0.5, 0xFFFF00, 2);
        this.#graphics.moveTo(0, 0);
        this.#graphics.lineTo(0, -20);
        this.#graphics.moveTo(0, 0)
        this.#graphics.lineTo(0, 20);
        this.#graphics.moveTo(-20, 0);
        this.#graphics.lineTo(20, 0);
        this.#graphics.moveTo(15, -15);
        this.#graphics.lineTo(-15, 15);
        this.#graphics.moveTo(-15, -15)
        this.#graphics.lineTo(15, 15);
        this.#graphics.moveTo(-20, 0);
        this.#graphics.lineTo(20, 0);
        this.#graphics.moveTo(-5, -10);
        this.#graphics.lineTo(5, 10)
        this.#graphics.moveTo(5, -10);
        this.#graphics.lineTo(-5, 10);
        this.#graphics.moveTo(-10, -5);
        this.#graphics.lineTo(10, 5);
        this.#graphics.moveTo(10, -5);
        this.#graphics.lineTo(-10, 5);
    }



    move() {
        this.#currentSlot = this.#tor.validateSlot(this.#currentSlot);

        if (this.isEnd) {
            this.#graphics.visible = false;
            return;
        } else {
            this.#wielkoscWybuchu = this.#wielkoscWybuchu - 0.5;

        }

        let position = this.#tor.getPosition(this.#currentSlot, this.#distance);
        let rotation = this.#tor.getRotation(this.#currentSlot);
        let scale = this.#tor.getScale(this.#currentSlot, this.#distance);

        this.#graphics.scale.x = scale * this.#wielkoscWybuchu;
        this.#graphics.scale.y = scale * this.#wielkoscWybuchu;
        this.#graphics.x = position.x;
        this.#graphics.y = position.y;
        this.#graphics.rotation = rotation + Math.PI;
        this.#graphics.visible = true;
    }

    get graphics() {
        return this.#graphics;
    }

    set graphics(newGraphics) {
        this.#graphics = newGraphics;
    }

    get isEnd() {
        if (this.#wielkoscWybuchu <= 0.5) {
            return true;
        }
    }
}
