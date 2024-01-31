import * as PIXI from "pixi.js";
import { Pocisk } from "./pocisk";
import { Tor } from "./tor";

export class Spikers {
    #graphics;
    #distance = 10;
    #tor;
    #currentSlot;

    //#pociski = new Set();
    constructor(tor) {
        this.#tor = tor;
        this.buildGraphics();
        this.#currentSlot = Math.floor(tor.slotCount * Math.random());
        console.log(this.#currentSlot);
        console.log(tor.slotCount);
    }

    buildGraphics() {
        const graphics = new PIXI.Graphics();
        graphics.lineStyle(1.5, 0x39FF14, 2);
        graphics.moveTo(-10, 40);
        graphics.lineTo(10, 40);
        graphics.lineTo(20, 30);
        graphics.lineTo(20, 10);
        graphics.lineTo(10, 0);
        graphics.lineTo(-10, 0);
        graphics.lineTo(-20, 10);
        graphics.lineTo(-20, 30);
        graphics.lineTo(-10, 35);
        graphics.lineTo(5, 35);
        graphics.lineTo(15, 25);
        graphics.lineTo(12, 12);
        graphics.lineTo(5, 5);
        graphics.lineTo(-5, 5);
        graphics.lineTo(-13, 10);
        graphics.lineTo(-13, 20);
        graphics.lineTo(-5, 27);
        graphics.lineTo(0, 27);
        graphics.lineTo(4, 24);
        graphics.lineTo(4, 17);
        graphics.lineTo(0, 15);
        graphics.lineTo(-5, 15);
        graphics.lineTo(-7, 17);
        graphics.lineTo(-3, 20);




        // graphics.setTransform(100, 100, 2, 2, 0, 0, 0, 0);

        this.#graphics = graphics;
    }

    move() {
        this.#distance -= 0.05;
        if (this.#distance <= 0) {
            this.#distance = 10;
        }


        let position = this.#tor.getPosition(this.#currentSlot, this.#distance);
        let rotation = this.#tor.getRotation(this.#currentSlot);
        let scale = this.#tor.getScale(this.#currentSlot, this.#distance);

        this.#graphics.x = position.x;
        this.#graphics.y = position.y;
        this.#graphics.rotation = rotation + Math.PI;
        this.#graphics.scale.x = scale * 2.2;
        this.#graphics.scale.y = scale * 2.2;
    }

    get graphics() {
        return this.#graphics;
    }

}
