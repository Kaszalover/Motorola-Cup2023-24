import * as PIXI from "pixi.js";

export class Landscape {

    #graphics;

    constructor() {
        this.#graphics = new PIXI.Graphics();
        this.#graphics.clear();
        this.buildGeometry(this.#graphics, 0);
        this.buildGeometry(this.#graphics, 450);
        this.#graphics.position.x = 0;
        this.#graphics.position.y = 250;
        this.#graphics.scale.x = 2;
        this.#graphics.scale.y = 2;
    }

    buildGeometry(graphics, offsetX) {
        graphics.lineStyle(0.5, 0xFF22FF, 0.8);

        this.vectors.forEach((multiLine) => {
            multiLine.forEach((p, index) => {
                if (index == 0) {
                    graphics.moveTo(p.x + offsetX, -p.y);
                    return;
                }
                graphics.lineTo(p.x + offsetX, -p.y);
            });
        });
    }

    move(playerRotation) {
        let rotation = playerRotation % 360;
        rotation = rotation < 0 ? 360 + rotation : rotation;
        let x = - (450 * rotation / 45);
        x = x % 900;
        this.#graphics.position.x = x;
    }

    get graphics() {
        return this.#graphics;
    }
    
    vectors = [
        [
            { x: 5, y: 0 },
            { x: 15, y: 5 },
            { x: 20, y: 0 },
            { x: 15, y: 5 },
            { x: 20, y: 10 },
            { x: 25, y: 0 },
            { x: 20, y: 10 },
            { x: 30, y: 0 },
            { x: 25, y: 5 },
            { x: 30, y: 8 },
            { x: 50, y: 0 },
        
        ],
            //2
        [
            { x: 70, y: 0 },
            { x: 90, y: 7 },
            { x: 120, y: 0 },
            { x: 115, y: 10 },
            { x: 110, y: 5 }, //?
            { x: 120, y: 0 },
            { x: 140, y: 15 },
            { x: 150, y: 5 },
            { x: 147, y: 0 }, //?
            { x: 157, y: 20 }, //wulkan pocatek
            { x: 159, y: 18 },
            { x: 161, y: 20 },
            { x: 163, y: 18 },
            { x: 165, y: 20 }, //wulkan koniec
            { x: 175, y: 0 },
            { x: 190, y: 15 },
            { x: 195, y: 0 },
            { x: 190, y: 15 },
            { x: 200, y: 0 },
            { x: 195, y: 10 },
            { x: 200, y: 15 },
            { x: 210, y: 0 },
            { x: 205, y: 10 },
            { x: 210, y: 13 },
            { x: 220, y: 0 },

        ],

        //3(ten przecienty)
        [
            { x: 250, y: 0 },
            { x: 270, y: 8 },
            { x: 280, y: 0 },
            { x: 275, y: 5 },
            { x: 285, y: 10 },
            { x: 290, y: 5 },
            { x: 285, y: 0 },
            { x: 300, y: 10 },
            { x: 305, y: 0 },
            { x: 300, y: 10 },
            { x: 310, y: 5 },
            { x: 320, y: 0 },
        ],

        //ksiezyc
        [
            { x: 305, y: 25 },
            { x: 315, y: 25 },
            { x: 318, y: 27 },
            { x: 320, y: 30 },
            { x: 320, y: 40 },
            { x: 318, y: 43 },
            { x: 315, y: 45 },
            { x: 303, y: 45 },
            { x: 330, y: 43 },
            { x: 300, y: 40 },
            { x: 300, y: 30 },
            { x: 303, y: 27 },
            { x: 305, y: 25 },
            //
            { x: 303, y: 27 },
            { x: 300, y: 30 },
            { x: 305, y: 28 },
            { x: 310, y: 29 },
            { x: 315, y: 33 },
            { x: 317, y: 35 },
            { x: 316.5, y: 38 },
            { x: 303, y: 45 },
            { x: 315, y: 45 },
            { x: 318, y: 43 },
            { x: 320, y: 40 },
            { x: 320, y: 30 },
            { x: 318, y: 27 },
            { x: 315, y: 25 },
            { x: 305, y: 25 },
            //
            { x: 303, y: 27 },
            { x: 300, y: 30 },
            { x: 305, y: 28 },
            { x: 310, y: 29 },
            { x: 315, y: 33 },
            { x: 317, y: 35 },
            { x: 316.5, y: 38 },
            { x: 303, y: 45 },
            { x: 315, y: 45 },
            { x: 318, y: 43 },
            { x: 320, y: 40 },
            { x: 320, y: 30 },
            { x: 318, y: 27 },
            { x: 315, y: 25 },
            { x: 305, y: 25 },
            //
            { x: 303, y: 27 },
            { x: 300, y: 30 },
            { x: 305, y: 28 },
            { x: 310, y: 29 },
            { x: 315, y: 33 },
            { x: 317, y: 35 },
            { x: 316.5, y: 38 },
            { x: 303, y: 45 },
            { x: 315, y: 45 },
            { x: 318, y: 43 },
            { x: 320, y: 40 },
            { x: 320, y: 30 },
            { x: 318, y: 27 },
            { x: 315, y: 25 },
            { x: 305, y: 25 },
            //
            { x: 303, y: 27 },
            { x: 300, y: 30 },
            { x: 305, y: 28 },
            { x: 310, y: 29 },
            { x: 315, y: 33 },
            { x: 317, y: 35 },
            { x: 316.5, y: 38 },
            { x: 303, y: 45 },
            { x: 315, y: 45 },
            { x: 318, y: 43 },
            { x: 320, y: 40 },
            { x: 320, y: 30 },
            { x: 318, y: 27 },
            { x: 315, y: 25 },
            { x: 305, y: 25 },
            //
            { x: 303, y: 27 },
            { x: 300, y: 30 },
            { x: 305, y: 28 },
            { x: 310, y: 29 },
            { x: 315, y: 33 },
            { x: 317, y: 35 },
            { x: 316.5, y: 38 },
            { x: 303, y: 45 },
            { x: 315, y: 45 },
            { x: 318, y: 43 },
            { x: 320, y: 40 },
            { x: 320, y: 30 },
            { x: 318, y: 27 },
            { x: 315, y: 25 },
            { x: 305, y: 25 },


        ],
        //gory 
        [
            { x: 325, y: 0 },
            { x: 330, y: 5 },
            { x: 335, y: 0 },
            { x: 330, y: 5 },
            { x: 345, y: 0 },
            { x: 330, y: 4 },
            { x: 340, y: 10 },
            { x: 360, y: 0 },
            { x: 380, y: 5 },
            { x: 385, y: 0 },
            { x: 380, y: 5 },
            { x: 385, y: 5 },
            { x: 395, y: 0 },
            { x: 410, y: 10 },
            { x: 420, y: 0 },
            { x: 425, y: 5 },
            { x: 430, y: 5 },
            { x: 435, y: 0 },

        ]
    ];
}
//1

