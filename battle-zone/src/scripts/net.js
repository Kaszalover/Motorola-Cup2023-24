import * as PIXI from "pixi.js";

export class Net {
    #tor; 
    #graphics;
    #slot;
    #distance = 10;

    constructor(tor, slot) {
        this.#tor = tor;
        this.#slot = slot;
        this.#graphics = new PIXI.Graphics();
        this.buildGraphics(this.#graphics);
    }

    buildGraphics(graphics) {
        graphics.lineStyle(4.2, 0xff0000, 2);
    }

    increaseDistance() {
        if (this.#distance >= 2) {
            this.#distance -= 1.0;
        }
    }

    decreaseDistance() {
        if (this.#distance < 10) {
            this.#distance += 1.0;
        }
    }

    get distance() {
        return this.#distance;
    }

    get isEmpty() {
        return this.#distance > 9; 
    }

    move() {
        
        let p1 = this.#tor.getPosition(this.#slot, this.#distance);
        let p2 = this.#tor.getPosition(this.#slot, 10);
        this.#graphics.clear();
        this.#graphics.lineStyle(2.2, 0x44ff00, 2);
        this.#graphics.moveTo(p2.x, p2.y);
        this.#graphics.lineTo(p1.x, p1.y);     
    }

    get graphics() {
        return this.#graphics;
    }

    get slot() {
        return this.#slot;
    }
}
