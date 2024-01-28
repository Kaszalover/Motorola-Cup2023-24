import * as PIXI from "pixi.js";
import * as MathCalc from "./mathCalculations.js";
import { Vec3, Matrix4 } from "@jingwood/graphics-math";

export class Tor {
  #graphics;
  #position;
  #cameraRotation = 0;
  #highlightSegment = 1;
  #far = 0;

  constructor(workingArea) {
    this.#position = { x: workingArea.width / 2, y: workingArea.height / 2 };
    this.#graphics = new PIXI.Graphics();
    this.buildTrack(this.#graphics);
  }

  buildTrack(graphics) {
    graphics.clear();
    graphics.lineStyle(2, 0xffffff, 0.5);
    //graphics.lineStyle(2, 0xfeeb77, 1);
    graphics.drawCircle(0, 0, 1);

    let pattern = [
      { x: -20, y: -20 },
      { x: -20, y: 20 },
      { x: 20, y: 20 },
      { x: 20, y: -20 },
    ];

    let cameraView = new Matrix4(Matrix4.Identity);

    this.#cameraRotation += 0.01;
    cameraView.d2 = 10 * Math.sin(this.#cameraRotation);
    cameraView.d1 = 10 * Math.cos(this.#cameraRotation);
    cameraView.d3 = 100 * Math.sin(this.#cameraRotation);

    MathCalc.initProjectionMatrix(-90, 0.1, 0.4, cameraView);

    this.#far -= 0.1;
    if (this.#far < -8) {
      this.#far = 30;
    }
    for (let index = 0; index < pattern.length - 1; index++) {
      let farFront = 0.5 + this.#far;
      let farBack = 8 + this.#far;
      if (farFront < 0) {
        farFront = 0.1;
      }
      if (farBack < 0) {
        farBack = 0.1;
      }

      graphics.lineStyle(2, 0xffffff, 0.5);
      if (index == this.#highlightSegment) {
        graphics.lineStyle(2, 0xfeeb77, 1);
      }
      const v1 = new Vec3(pattern[index].x, pattern[index].y, farFront);
      const v2 = new Vec3(pattern[index + 1].x, pattern[index + 1].y, farFront);
      const v3 = new Vec3(pattern[index + 1].x, pattern[index + 1].y, farBack);
      const v4 = new Vec3(pattern[index].x, pattern[index].y, farBack);

      let p1 = MathCalc.multPointMatrix(v1, cameraView);
      let p2 = MathCalc.multPointMatrix(v2, cameraView);
      let p3 = MathCalc.multPointMatrix(v3, cameraView);
      let p4 = MathCalc.multPointMatrix(v4, cameraView);

      graphics.moveTo(p1.x, p1.y);
      graphics.lineTo(p2.x, p2.y);
      graphics.lineTo(p3.x, p3.y);
      graphics.lineTo(p4.x, p4.y);
      graphics.lineTo(p1.x, p1.y);
    }
  }

  get position() {
    return this.#position;
  }

  set position(newPosition) {
    this.#position = newPosition;
  }

  move() {
    this.buildTrack(this.#graphics);
    this.#graphics.x = this.#position.x;
    this.#graphics.y = this.#position.y;
  }

  get graphics() {
    return this.#graphics;
  }
}
