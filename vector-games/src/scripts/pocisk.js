import * as PIXI from "pixi.js";

export class Pocisk {
    #graphic;
    #position;
    #energia

    constructor(position, direction, arena) {

        this.direction = direction;
        this.arena = arena;
        this.#position = position;
        this.#energia = 50;

        this.buildGraphicsPocisk();
        
    }

    buildGraphicsPocisk() {
        const graphics = new PIXI.Graphics();
        graphics.lineStyle(2, 0xFEEB77, 1);
        graphics.drawCircle(0, 0, 1);
        this.#graphic = graphics;
    }
    get position() {
        return this.#position;
    }

    get czyMamEnergie() {
        return this.#energia > 0;
    }

    set position(newPosition) {
        this.#position = newPosition;
    }

    move() {
        this.#position.x += this.direction.x;
        this.#position.y += this.direction.y;
        this.#energia--;
        if (this.#energia <= 0) {
            return;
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
}
