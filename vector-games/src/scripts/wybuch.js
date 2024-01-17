import * as PIXI from "pixi.js";

export class Wybuch {
    #graphic;
    #position;
    #energia

    constructor(position) {

        this.#position = position;
        this.#energia = 17;
        const graphics = new PIXI.Graphics();
        this.#graphic = graphics;
    }

    get position() {
        return this.#position;
    }



    set position(newPosition) {
        this.#position = newPosition;
    }

    move() {
        this.#graphic.clear();
        this.#energia++
        this.#graphic.lineStyle(3, 0xFEEB77, 1);
        this.#graphic.drawCircle(-30 + this.#energia, -25 + this.#energia, 1);
        this.#graphic.drawCircle(25 - this.#energia, -10 + this.#energia, 1);
        this.#graphic.drawCircle(5 - this.#energia, 20 - this.#energia, 1);
        if (this.#energia> 70) {
            this.#graphic.clear();
            return;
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
}
