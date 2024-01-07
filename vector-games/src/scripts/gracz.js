import * as PIXI from "pixi.js";

export class Gracz {
    #graphic;
    #position;

    constructor(arena) {
        this.#position = {
            x: arena.width / 2, y: arena.height / 2
        };
        this.arena = arena;
        this.buildGraphics();
    }

    buildGraphics() {
        
        const graphics = new PIXI.Graphics();

        graphics.lineStyle(2, 0xffffff, 1);
        graphics.moveTo(0 - 19, 0 - 29);
        graphics.lineTo(19 - 19, 58 - 29);
        graphics.lineTo(39 - 19, 0 - 29);
        graphics.moveTo(5 - 19, 12 - 29);
        graphics.lineTo(35 - 19, 12 - 29);
        graphics.moveTo(30 - 19, 0 - 19);
        graphics.lineTo(19 - 19, -30 - 19);
        graphics.lineTo(9 - 19, 0 - 19);
       

        this.#graphic = graphics;
    }

   

    get position() {
        return this.#position;
    }

    set position(newPosition) {
        this.#position = newPosition;
    }

    move() {
        // this.#position.x += this.direction.x;
        // this.#position.y += this.direction.y;

        // if (this.#position.x < -50) {
        //     this.#position.x = this.arena.width;
        // }
        // if (this.#position.y < -50) {
        //     this.#position.y = this.arena.height;
        // }
        // if (this.#position.x > this.arena.width) {
        //     this.#position.x = -50;
        // }
        // if (this.#position.y > this.arena.height) {
        //     this.#position.y = -50;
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
