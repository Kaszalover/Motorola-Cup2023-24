import * as PIXI from "pixi.js";
import { Tor } from "./tor";

export class Wybuch {
    #graphics;
    #energia
    #tor;
    #currentSlot;
    #distance = 10;
    #wielkoscWybuchu = 0;


    constructor(tor) {
        const graphics = new PIXI.Graphics();
        this.#graphics = graphics;

        this.#tor = tor;
        this.buildGraphics();
        this.#currentSlot = Math.floor(tor.slotCount * Math.random());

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

        if (this.#wielkoscWybuchu > 30) {
            //this.#graphics.clear();
            this.#graphics.visible = false;
            return;
        } else {
            this.#wielkoscWybuchu = this.#wielkoscWybuchu + 0.8;

        }


        this.#currentSlot = this.#tor.validateSlot(this.#currentSlot);
        this.#distance = 6;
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
        if(this.#wielkoscWybuchu > 30) {
            return true;
        }
    }
}
