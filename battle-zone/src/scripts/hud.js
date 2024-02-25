import * as PIXI from "pixi.js";

export class Hud {

    #graphics;
    #crashCount = 0;

    constructor() {
        this.#graphics = new PIXI.Graphics();
        this.#graphics.clear();
        this.buildGeometry(this.#graphics, 0);
        this.#graphics.scale.x = 4;
        this.#graphics.scale.y = 4;

        this.#graphics.position.x = 400;
        this.#graphics.position.y = 250;
    }

    buildGeometry(graphics, geometryIndex, isCrash) {
        this.vectors[geometryIndex].forEach((multiLine) => {
            multiLine.forEach((p, index) => {
                if (index + 1 > this.#crashCount / 4 && isCrash) {
                    return;
                }

                if (index == 0) {
                    graphics.moveTo(p.x, p.y);
                    return;
                }
                graphics.lineTo(p.x, p.y);
            });
        });
    }

    move(state) {
        this.#graphics.clear();

        switch (state) {
            case "cross":
                this.#crashCount = 0;
                this.#graphics.scale.x = 2;
                this.#graphics.scale.y = 2;
                this.#graphics.lineStyle(1, 0xFFFFFF, 0.8);
                this.buildGeometry(this.#graphics, 0, false);                
                break;
            case "cross-hit":
                this.#crashCount = 0;
                this.#graphics.scale.x = 2;
                this.#graphics.scale.y = 2;
                this.#graphics.lineStyle(1, 0xFF3333, 0.8);
                this.buildGeometry(this.#graphics, 1, false);                
                break;
            case "damage":
                this.#graphics.scale.x = 4;
                this.#graphics.scale.y = 4;
                this.#graphics.lineStyle(1, 0xFFFFFF, 0.8);
                this.buildGeometry(this.#graphics, 2, true);                
                break;
            default:
                break;
        }
        this.#crashCount++;
        if (this.#crashCount > 64) {
            this.#crashCount = 64;
        }
    }

    get graphics() {
        return this.#graphics;
    }

    
    vectors = [
        [
        [
            { x: -30, y: -10 },
            { x: -30, y: -30 },
            { x: 0, y: -30 },
            { x: 0, y: -50 },
            { x: 0, y: -30 },
            { x: 30, y: -30 },
            { x: 30, y: -10 },
        ],
        [
            { x: -30, y: 10 },
            { x: -30, y: 30 },
            { x: 0, y: 30 },
            { x: 0, y: 50 },
            { x: 0, y: 30 },
            { x: 30, y: 30 },
            { x: 30, y: 10 },
        ]
        ],
        //drugi celownik
        [
        [
            { x: -10, y: -10 },
            { x: -30, y: -30 },
            { x: 0, y: -30 },
            { x: 0, y: -50 },
            { x: 0, y: -30 },
            { x: 30, y: -30 },
            { x: 10, y: -10 },
        ],
        [
            { x: -10, y: 10 },
            { x: -30, y: 30 },
            { x: 0, y: 30 },
            { x: 0, y: 50 },
            { x: 0, y: 30 },
            { x: 30, y: 30 },
            { x: 10, y: 10 },
        ]
        ],
        //pekniecie ekranu
        [
            [
            { x: -20, y: 30 },
            { x: -40, y: 60 },
            { x: -10, y: 80 },
            { x: -40, y: 60 },
            { x: -60, y: 80 },
            { x: -80, y: 50 },
        ],
        [
            { x: -20, y: 30 },
            { x: 20, y: 60 },
            { x: 30, y: 50 },
            { x: 50, y: 90 },
        ],
        [
            { x: -20, y: 30 },
            { x: 10, y: 0 },
            { x: 30, y: 0 },
            { x: 30, y: -10 },
            { x: 50, y: -10 },
            { x: 60, y: -30 },
            { x: 50, y: -10 },
            { x: 40, y: -40 },
            { x: 20, y: -50 },
            { x: 40, y: -40 },
            { x: 50, y: -10 },
            { x: 80, y: 10 },
            { x: 70, y: 20 },
            { x: 100, y: 30 },
            { x: 70, y: 20 },
            { x: 80, y: 10 },
            { x: 100, y: -30 },
            { x: 110, y: -10 },
            { x: 100, y: 0 },
            { x: 110, y: -10 },
            { x: 100, y: -30 },
            { x: 80, y: 10 },
        
        ],
        [
            { x: -20, y: 30 },
            { x: -30, y: 0 },
            { x: -10, y: -30 },
            { x: 0, y: -60 },
            { x: 10, y: -70 },
        ],
        [
            { x: -20, y: 30 },
            { x: -40, y: 20 },
            { x: -30, y: 10 },
            { x: -50, y: 0 },
            { x: -70, y: 10 },
            { x: -50, y: 0 },
            { x: -50, y: -10 },
            { x: -40, y: -30 },
            { x: -50, y: -10 },
            { x: -70, y: -40 },
            { x: -80, y: -40 },
            { x: -90, y: -50 },
            { x: -80, y: -40 },
            { x: -80, y: -20 },
        ]
    ]
    ];
}

