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
        console.log("gdzie pocisk");
        console.trace();
    }

    buildGraphicsPocisk() {
        const graphics = new PIXI.Graphics();
        graphics.lineStyle(2, 0xFEEB77, 1);
        graphics.drawCircle(10, 5, 1);

        this.#graphic = graphics;
        //this.move();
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
            // this.#graphic.clear();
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

        // if (this.direction.x > 20 || this.#position.y > 20) {
        //     this.#graphic.clear();
        //     this.#position.x = 1000;
        //     this.#position.y = 1000;
        // }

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
