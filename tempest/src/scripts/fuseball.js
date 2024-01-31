import * as PIXI from "pixi.js";
import { Pocisk } from "./pocisk";
import { Tor } from "./tor";

export class Fuseball {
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
        graphics.lineStyle(1.2, 0xFF0000, 2);
        graphics.moveTo(20, 20);
        graphics.lineTo(17, 18);
        graphics.lineTo(19, 10);
        graphics.lineTo(16, 7);
        graphics.lineTo(9, 8);
        graphics.lineTo(10, 5);
        graphics.lineStyle(1.2, 0xFFFF00, 2);
        graphics.moveTo(20, 20);
        graphics.lineTo(27, 16);
        graphics.lineTo(26, 7);
        graphics.lineTo(30, 6);
        graphics.lineTo(27, 4);
        graphics.lineTo(30, 2);
        graphics.lineStyle(1.2, 0x39FF14, 2);
        graphics.moveTo(20, 20);
        graphics.lineTo(25, 21);
        graphics.lineTo(26, 26);
        graphics.lineTo(31, 22);
        graphics.lineTo(34, 23);
        graphics.lineTo(36, 31);
        graphics.lineStyle(1.2, 0xFF00FF, 2);
        graphics.moveTo(20, 20);
        graphics.lineTo(21, 26);
        graphics.lineTo(16, 29);
        graphics.lineTo(24, 32);
        graphics.lineTo(20, 34);
        graphics.lineTo(22, 36);
        graphics.lineStyle(1.2, 0x00FFFF, 2);
        graphics.moveTo(20, 20);
        graphics.lineTo(12, 24);
        graphics.lineTo(13, 20);
        graphics.lineTo(9, 21);
        graphics.lineTo(7, 23);
        graphics.lineTo(8, 26);
        graphics.lineTo(5, 32);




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
