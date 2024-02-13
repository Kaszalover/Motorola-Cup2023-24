import * as PIXI from "pixi.js";
import { Tor } from "./tor";

export class Wybuch {
    #graphics;
    #energia
    #tor;
    #currentSlot;
    #distance = 10;
    #wielkoscWybuchu = 5;


    constructor(tor ,slot, distance) {
        const graphics = new PIXI.Graphics();
        this.#graphics = graphics;

        this.#tor = tor;
        this.buildGraphics();
        this.#currentSlot = slot;
        this.#distance = distance;
        this.move();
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
        //this.#graphic.clear();
        //this.#distance -= 0.1;
        if (this.isEnd) {
            //this.#graphics.clear();
            this.#graphics.visible = false;
            return;
        } else {
            this.#wielkoscWybuchu = this.#wielkoscWybuchu - 0.5;

        }

        // if (this.#graphics.x <= 100 || this.#graphics.y <= 100) {
        //     this.#graphics.visible = false;
        // }


        this.#currentSlot = this.#tor.validateSlot(this.#currentSlot);
        
        // if (this.#distance <= 0) {
        //     this.#distance = 10;
        // }

        let position = this.#tor.getPosition(this.#currentSlot, this.#distance);
        let rotation = this.#tor.getRotation(this.#currentSlot);
        let scale = this.#tor.getScale(this.#currentSlot, this.#distance);


        this.#graphics.scale.x = scale * this.#wielkoscWybuchu;
        this.#graphics.scale.y = scale * this.#wielkoscWybuchu;
        this.#graphics.x = position.x;
        this.#graphics.y = position.y;
        this.#graphics.rotation = rotation + Math.PI;
    }

    get graphics() {
        return this.#graphics;
    }

    set graphics(newGraphics) {
        this.#graphics = newGraphics;
    }

    get isEnd() {
        if(this.#wielkoscWybuchu < 0) {
            return true;
        }
    }
}
