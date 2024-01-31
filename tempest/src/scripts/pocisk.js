import * as PIXI from "pixi.js";

export class Pocisk {
    #graphic;
    #slot;
    #distance = 0;
    #tor;
   


    constructor(slot, tor, distance) {
        this.#slot = slot;
        this.#tor = tor;
        this.#distance = distance;

        this.buildGraphicsPocisk();

    }

    buildGraphicsPocisk() {
        const graphics = new PIXI.Graphics();
        graphics.lineStyle(2, 0xFEEB77, 1);
        graphics.drawCircle(0, 0, 1);

        this.#graphic = graphics;
        //this.move();
    }

    get exitedTrack() {
        return this.#distance > 10;
    }

    move() {
        if (this.#slot > this.#tor.slotCount - 1) {
            this.#slot = 0;
        }

        this.#distance += 0.05;

        let position = this.#tor.getPosition(this.#slot, this.#distance);
        let scale = this.#tor.getScale(this.#slot, this.#distance);

        this.#graphic.x = position.x;
        this.#graphic.y = position.y;
        this.#graphic.scale.x = scale * 2.2;
        this.#graphic.scale.y = scale * 2.2;

    }

    get graphic() {
        return this.#graphic;
    }

    set graphic(newGraphics) {
        this.#graphic = newGraphics;
    }
}
