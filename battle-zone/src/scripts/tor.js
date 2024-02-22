import * as PIXI from "pixi.js";
import * as MathCalc from "./mathCalculations.js";
import { Vec3, Matrix4 } from "@jingwood/graphics-math";
import { VectorsData } from "./vectorsData.js";
import { Landscape } from "./landscape.js";
import { Hud } from "./hud.js";
import { tan } from "mathjs";

export class Tor {
  #graphics;
  #position;
  #cameraRotation = 0;
  #objectRotation = 0;
  #highlightSlot = 1;
  #far = 1;
  #trackIndex = 0;
  #tracks;
  #stage;
  #opponents = new Set();
  #currentColor = 0xff22ff;
  #keyMap = {};
  #isTargetInCross;
  #landscape;
  #hud;
  #ufo;
  #tank;
  #reloadTime = 50;
  #bullet;
  #explosion;

  #timerFlicking = 0;
  #levelUp;

  #tankOne = VectorsData[0];
  #radar = VectorsData[1];
  #rocket = VectorsData[2];
  #ufoGeometry = VectorsData[3];
  #tankTwo = VectorsData[4];
  #blockOne = VectorsData[5];
  #blockTwo = VectorsData[6];
  #pyramidOne = VectorsData[7];
  #pyramidTwo = VectorsData[8];

  #arena = new Set();
  #playerPosition = new Vec3(0, 0, 0);
  #playerRotation = 0;

  constructor(workingArea, stage) {
    this.#position = { x: workingArea.width / 2, y: workingArea.height / 2 };
    this.#graphics = new PIXI.Graphics();
    this.#stage = stage;
    this.generateArena();

    this.#tank = {
      geometry: this.#tankOne,
      position: new Vec3(100, 0, 100),
      //direction: true
    };
    this.#ufo = {
      geometry: this.#ufoGeometry,
      position: new Vec3(100, 0, 100),
      direction: true,
    };
    this.#explosion = {
      position: new Vec3(0, 0, 0),
      visible: false,
      couter: 0,
    };
    this.#landscape = new Landscape();
    stage.addChild(this.#landscape.graphics);
    this.#hud = new Hud();
    stage.addChild(this.#hud.graphics);

    let localKeyMap = this.#keyMap;

    this.#bullet = {
      position: new Vec3(0, 0, 0),
      geometry: [],
      direction: new Vec3(0, 0, 0),
      visible: false,
    };

    document.addEventListener("keydown", (e) => {
      localKeyMap[e.key] = true;
    });

    document.addEventListener("keyup", (e) => {
      localKeyMap[e.key] = false;
    });
  }

  readKeyPress(key) {
    if (this.#keyMap[key]) {
      return true;
    }
    return false;
  }

  generateArena() {
    this.#arena.clear();

    const possibleElements = [
      this.#blockOne,
      this.#blockTwo,
      this.#pyramidOne,
      this.#pyramidTwo,
    ];

    for (let index = 0; index < 400; index++) {
      let elementIndex = Math.floor(Math.random() * 4);
      elementIndex = elementIndex % 4;
      let x = Math.random() * 300 - 150;
      let z = Math.random() * 300 - 150;

      this.#arena.add({
        geometry: possibleElements[elementIndex],
        position: new Vec3(x, -10, z),
      });
    }
  }

  set trackIndex(newTrackIndex) {
    this.#trackIndex = newTrackIndex;
    if (this.#trackIndex > 15) {
      this.#trackIndex = 0;
    }
  }

  get trackIndex() {
    return this.#trackIndex;
  }

  get stage() {
    return this.#stage;
  }

  get opponents() {
    return this.#opponents;
  }

  levelUp() {
    this.#levelUp = 20;
  }

  calculateGeometry(geometry, move, matrixRotation, normalize) {
    let divFactor = normalize ? 90 : 1;
    let result = new Array(geometry.length);
    geometry.forEach((surface, index) => {
      let newSurface = new Array(surface.length);
      result[index] = newSurface;
      surface.forEach((v, vIndex) => {
        let nv = new Vec3(v.x / divFactor, v.y / divFactor, v.z / divFactor);
        nv = nv.mulMat(matrixRotation);
        nv = nv.add(move);
        newSurface[vIndex] = nv;
      });
    });
    return result;
  }

  drawObject(graphics, geometry, move) {
    let currentVector = geometry;
    let cameraView = new Matrix4(Matrix4.Identity);
    MathCalc.initProjectionMatrix(120, 0.1, 200, cameraView);
    let mr = new Matrix4().loadIdentity();
    mr.rotateZ(180);

    let zDist = move.z;
    let xDist = move.x;
    if (zDist < 0) {
      return false;
    }

    let isUnderCross = false;

    graphics.lineStyle(1, this.#currentColor, 0.8);
    currentVector.forEach((surface) => {
      surface.forEach((v, index) => {
        let v1 = new Vec3(v.x / 90, v.y / 90, v.z / 90);
        v1 = v1.mulMat(mr);
        v1.z += zDist;
        v1.x += xDist;
        v1.y += 0.5;
        let p = MathCalc.multPointMatrix(v1, cameraView);
        p.x = (p.x + 1) * 0.5 * 800;
        p.y = (1 - (p.y + 1) * 0.5) * 800 - 150;
        if (index == 0) {
          graphics.moveTo(p.x, p.y);
          isUnderCross = isUnderCross | this.isInCross(p.x, p.y);
          return;
        }
        graphics.lineTo(p.x, p.y);
        if (index === surface.length - 1) {
          v1 = new Vec3(
            surface[0].x / 90,
            surface[0].y / 90,
            surface[0].z / 90
          );
          v1 = v1.mulMat(mr);
          v1.z += zDist;
          v1.x += xDist;
          v1.y += 0.5;
          p = MathCalc.multPointMatrix(v1, cameraView);
          p.x = (p.x + 1) * 0.5 * 800;
          p.y = (1 - (p.y + 1) * 0.5) * 800 - 150;
          graphics.lineTo(p.x, p.y);
          isUnderCross = isUnderCross | this.isInCross(p.x, p.y);
        }
      });
    });
    return isUnderCross;
  }

  isInCross(x, y) {
    return x > 350 && x < 450 && y > 200 && y < 300;
  }

  flicking() {
    this.#timerFlicking = 20;
  }

  get position() {
    return this.#position;
  }

  set position(newPosition) {
    this.#position = newPosition;
  }

  move() {
    this.#isTargetInCross = false;
    this.#landscape.move(this.#playerRotation);

    this.#graphics.clear();
    this.#cameraRotation += 0.01;
    this.#objectRotation++;
    this.#reloadTime =
      this.#reloadTime > 0 ? this.#reloadTime - 1 : this.#reloadTime;
    this.collisionTankAndUfo(this.#bullet.position, 1.5);

    let mr = new Matrix4().loadIdentity();
    mr.rotateY(this.#objectRotation * 4);
    let radar = this.calculateGeometry(
      VectorsData[1],
      new Vec3(-70, 60, 0),
      mr
    );
    /*
    this.drawObject(this.#graphics, radar, { x: 0, y: 0, z: 5 });
    this.drawObject(this.#graphics, VectorsData[this.#trackIndex], {
      x: 0,
      y: 0,
      z: 5,
    });
*/
    let renderedObject = 0;
    mr = new Matrix4().loadIdentity();
    mr.rotateY(this.#playerRotation);

    let tr = new Matrix4().loadIdentity();
    tr.rotateY(-this.#playerRotation);

    this.drawExposion(mr);
    this.drawUfo(mr);
    this.drawTank(mr);
    this.drawBullets(mr);
    this.#hud.move(this.#isTargetInCross ? "cross-hit" : "cross");

    this.#currentColor = 0xff22ff;
    if (this.#bullet.visible) {
      this.#bullet.position = this.#bullet.position.add(this.#bullet.direction);
      if (this.#bullet.position.sub(this.#playerPosition).length() > 200) {
        this.#bullet.visible = false;
      }
    }

    this.#arena.forEach((e) => {
      let p = new Vec3(e.position);
      p = p.sub(this.#playerPosition);
      p = p.mulMat(mr);
      if (p.z < 3) {
        return;
      }

      let eRotated = this.calculateGeometry(
        e.geometry,
        new Vec3(0, 0, 0),
        tr,
        false
      );

      renderedObject++;
      this.drawObject(this.#graphics, eRotated, p);
    });
    this.#graphics.x = 0; //this.#position.x;
    this.#graphics.y = 0; //this.#position.y;

    if (this.readKeyPress("ArrowLeft")) {
      this.#playerRotation -= 0.5;
    }
    if (this.readKeyPress("ArrowRight")) {
      this.#playerRotation += 0.5;
    }
    if (this.readKeyPress("ArrowUp")) {
      let x = Math.sin((this.#playerRotation / 360) * 2 * Math.PI) * -1;
      let z = Math.cos((this.#playerRotation / 360) * 2 * Math.PI) * 1;

      let xc = Math.sin((this.#playerRotation / 360) * 2 * Math.PI) * -2.5;
      let zc = Math.cos((this.#playerRotation / 360) * 2 * Math.PI) * 2.5;

      let newPosition = this.#playerPosition.add(new Vec3(xc, 0, zc));
      if (!this.collisionRockCheck(newPosition, 2)) {
        this.#playerPosition = this.#playerPosition.add(new Vec3(x, 0, z));
      } else {
        newPosition = this.#playerPosition.add(new Vec3(xc, 0, 0));
        if (!this.collisionRockCheck(newPosition, 2)) {
          this.#playerPosition = this.#playerPosition.add(new Vec3(x, 0, 0));
        } else {
          newPosition = this.#playerPosition.add(new Vec3(0, 0, zc));
          if (!this.collisionRockCheck(newPosition, 2)) {
            this.#playerPosition = this.#playerPosition.add(new Vec3(0, 0, z));
          }
        }
      }
    }
    if (this.readKeyPress("ArrowDown")) {
      let x = Math.sin((this.#playerRotation / 360) * 2 * Math.PI) * 1;
      let z = Math.cos((this.#playerRotation / 360) * 2 * Math.PI) * -1;
      this.#playerPosition.x += x;
      this.#playerPosition.z += z;
    }
    if (this.readKeyPress(" ") && this.#reloadTime === 0) {
      console.log("shot");
      this.#reloadTime = 50;
      this.#bullet.position = new Vec3(this.#playerPosition);
      this.#bullet.visible = true;
      let x = Math.sin((this.#playerRotation / 360) * 2 * Math.PI) * -1;
      let z = Math.cos((this.#playerRotation / 360) * 2 * Math.PI) * 1;
      this.#bullet.position.x += x * 3;
      this.#bullet.position.z += z * 3;
      this.#bullet.position.y = -50;
      this.#bullet.direction.x = x * 2;
      this.#bullet.direction.z = z * 2;
    }

    let radarPoint = this.#tank.position.sub(this.#playerPosition);
    radarPoint = radarPoint.div(300).mul(60);
    let radarRotation = new Matrix4(Matrix4.Identity);
    radarRotation.rotateY(this.#playerRotation - 180);
    radarPoint = radarPoint.mulMat(radarRotation);
    if (radarPoint.length() < 65) {
      this.#graphics.lineStyle(4, 0xffffff, 1);
      this.#graphics.drawCircle(400 + radarPoint.x, 70 + radarPoint.z, 1.5);
    }
  }

  drawBullets(mr) {
    if (!this.#bullet.visible) {
      return;
    }

    if (this.collisionRockCheck(this.#bullet.position, 1)) {
      console.log("wybuch o skale");
      this.#explosion.position = new Vec3(this.#bullet.position);
      this.#explosion.visible = true;
      this.#explosion.couter = 0;
      this.#bullet.visible = false;
      return;
    }

    let p = new Vec3(this.#bullet.position);
    p = p.sub(this.#playerPosition);
    p = p.mulMat(mr);

    this.drawObject(
      this.#graphics,
      [
        [
          { x: -5, y: 40, z: 0 },
          { x: 5, y: 40, z: 0 },
          { x: 5, y: 50, z: 0 },
          { x: -5, y: 50, z: 0 },
        ],
        [
          { x: -5, y: 40, z: 0 },
          { x: 0, y: 45, z: 5 },
          { x: 5, y: 40, z: 0 },
        ],
        [
          { x: 5, y: 40, z: 0 },
          { x: 0, y: 45, z: 5 },
          { x: 5, y: 50, z: 0 },
        ],
        [
          { x: 5, y: 50, z: 0 },
          { x: 0, y: 45, z: 5 },
          { x: -5, y: 50, z: 0 },
        ],
        [
          { x: -5, y: 50, z: 0 },
          { x: 0, y: 45, z: 5 },
          { x: -5, y: 40, z: 0 },
        ],
      ],
      p
    );
  }
  collisionRockCheck(position, sensitiveRadius) {
    let collided = false;
    position = new Vec3(position);
    position.y = -10;
    this.#arena.forEach((rock) => {
      if (collided) {
        return;
      }
      if (position.sub(rock.position).length() < sensitiveRadius) {
        collided = true;
      }
    });
    return collided;
  }

  collisionTankAndUfo(position, sensitiveRadius) {
    position = new Vec3(position);
    position.y = 0;
    if (this.#tank.position.sub(position).length() < sensitiveRadius) {
      console.log("trafiony czolg");
      return true;
    }
    if (this.#ufo.position.sub(position).length() < sensitiveRadius) {
      console.log("trafione ufo");
      return true;
    }
  }

  drawUfo(mr) {
    this.#currentColor = 0xffffff;
    let p1 = new Vec3(
      Math.sin((this.#playerRotation / 360) * 2 * Math.PI) * -5,
      0,
      Math.cos((this.#playerRotation / 360) * 2 * Math.PI) * 5
    );
    let p2 = new Vec3(
      Math.sin((this.#playerRotation / 360) * 2 * Math.PI) * -105,
      0,
      Math.cos((this.#playerRotation / 360) * 2 * Math.PI) * 105
    );

    let pu = new Vec3(this.#ufo.position);

    let pt = p1;
    if (this.#ufo.direction) {
      pt = p2;
    }

    let ditance = pt.sub(pu);
    if (ditance.length() < 3) {
      this.#ufo.direction = !this.#ufo.direction;
    }
    let moveVector = ditance.normalize().mul(0.1);
    this.#ufo.position = this.#ufo.position.add(moveVector);

    let p = new Vec3(this.#ufo.position);
    p = p.sub(this.#playerPosition);
    p = p.mulMat(mr);
    if (p.z >= 5) {
      let mr = new Matrix4().loadIdentity();
      mr.rotateY(this.#objectRotation * 4);
      let ufoRotated = this.calculateGeometry(
        this.#ufo.geometry,
        new Vec3(0, 50, 0),
        mr
      );
      this.drawObject(this.#graphics, ufoRotated, p);
    }
  }

  drawTank(mr) {
    this.#currentColor = 0xffffff;
    let p1 = new Vec3(
      Math.sin((this.#playerRotation / 360) * 2 * Math.PI) * -5,
      0,
      Math.cos((this.#playerRotation / 360) * 2 * Math.PI) * 5
    );
    let p2 = new Vec3(
      Math.sin((this.#playerRotation / 360) * 2 * Math.PI) * -105,
      0,
      Math.cos((this.#playerRotation / 360) * 2 * Math.PI) * 105
    );

    let pu = new Vec3(this.#tank.position);

    let pt = p1;
    if (this.#tank.direction) {
      pt = p2;
    }

    let ditance = pt.sub(pu);
    if (ditance.length() < 3) {
      //this.#tank.direction = !this.#ufo.direction;
    }
    let moveVector = ditance.normalize().mul(0.1);
    // this.#ufo.position = this.#ufo.position.add(moveVector);

    let tr = new Matrix4().loadIdentity();
    tr.rotateY(-this.#playerRotation);
    let tankRotated = this.calculateGeometry(
      this.#tank.geometry,
      new Vec3(0, 0, 0),
      tr,
      false
    );

    let p = new Vec3(this.#tank.position);
    p = p.sub(this.#playerPosition);
    p = p.mulMat(mr);
    if (p.z >= 5) {
      let mr = new Matrix4().loadIdentity();
      mr.rotateY(this.#objectRotation * 4);
      this.#isTargetInCross = this.drawObject(this.#graphics, tankRotated, p);
    }
  }

  drawExposion(mr) {
    if (!this.#explosion.visible) {
      return;
    }
    this.#explosion.couter++;
    if (this.#explosion.couter > 20) {
      this.#explosion.couter = 0;
      this.#explosion.visible = false;
      return;
    }
    let p = new Vec3(this.#explosion.position);
    p = p.sub(this.#playerPosition);
    p = p.mulMat(mr);

    let cameraView = new Matrix4(Matrix4.Identity);
    MathCalc.initProjectionMatrix(120, 0.1, 200, cameraView);
    mr = new Matrix4().loadIdentity();
    mr.rotateZ(180);

    let zDist = p.z;
    let xDist = p.x;
    if (zDist < 0) {
      return;
    }

    let v1 = new Vec3(0, 0, 0);
    v1 = v1.mulMat(mr);
    v1.z += zDist;
    v1.x += xDist;
    v1.y += 0;
    p = MathCalc.multPointMatrix(v1, cameraView);
    p.x = (p.x + 1) * 0.5 * 800;
    p.y = (1 - (p.y + 1) * 0.5) * 800 - 150;

    let move = this.#explosion.couter;
    let x = p.x;
    let y = p.y;
    this.#graphics.lineStyle(2, 0xff0000, 1);
    this.#graphics.drawCircle(0 + x + move * 2, 0 + y + move * 2, 1);
    this.#graphics.drawCircle(1 + x + move * 0.5, 1 + y + move * 3, 1);
    this.#graphics.drawCircle(3 + x + move, -1 + y - move, 1);
    this.#graphics.drawCircle(-4 + x - move * 2, -2 + y - move * 3, 1);
    this.#graphics.drawCircle(-2 + x - move, 4 + y + move, 1);
    this.#graphics.drawCircle(-5 + x - move, -1 + y - move, 1);
    this.#graphics.drawCircle(-4 + x - move * 2, 2 + y + move * 2, 1);
  }

  get graphics() {
    return this.#graphics;
  }

  calculateFar(distance) {
    let farFront = 0.5 + this.#far;
    let farBack = 8 + this.#far;

    return farFront + (farBack - farFront) * (distance / 10);
  }

  calculateDistance(far) {
    let farFront = 0.5 + 1;
    let farBack = 8 + 1;
    let result = (-(this.#far - farFront) / (farBack - farFront)) * 10;
    console.log(`d: ${result} f: ${this.#far}`);
    return result;
  }

  getPosition(trackIndex, distance, edge) {
    let cameraView = new Matrix4(Matrix4.Identity);
    cameraView.d2 = 10 * Math.sin(this.#cameraRotation);
    cameraView.d1 = 10 * Math.cos(this.#cameraRotation);

    MathCalc.initProjectionMatrix(-110, 0.1, 0.4, cameraView);
    let farFront = 0.5 + this.#far;

    farFront = this.calculateFar(distance);

    let currentTrack = this.#tracks[this.#trackIndex];
    const v1 = new Vec3(
      currentTrack[trackIndex].x,
      currentTrack[trackIndex].y,
      farFront
    );

    const v2 = new Vec3(
      currentTrack[trackIndex + 1].x,
      currentTrack[trackIndex + 1].y,
      farFront
    );

    let p1 = MathCalc.multPointMatrix(v1, cameraView);
    let p2 = MathCalc.multPointMatrix(v2, cameraView);

    if (edge) {
      p1.x = p1.x + this.#position.x;
      p1.y = p1.y + this.#position.y;
      return p1;
    }
    p1.x = (p1.x + p2.x) / 2 + this.#position.x;
    p1.y = (p1.y + p2.y) / 2 + this.#position.y;
    return p1;
  }

  getRotation(trackIndex) {
    let cameraView = new Matrix4(Matrix4.Identity);
    cameraView.d2 = 10 * Math.sin(this.#cameraRotation);
    cameraView.d1 = 10 * Math.cos(this.#cameraRotation);

    MathCalc.initProjectionMatrix(-110, 0.1, 0.4, cameraView);
    let farFront = 0.5 + this.#far;

    let currentTrack = this.#tracks[this.#trackIndex];
    const v1 = new Vec3(
      currentTrack[trackIndex].x,
      currentTrack[trackIndex].y,
      farFront
    );
    const v2 = new Vec3(
      currentTrack[trackIndex + 1].x,
      currentTrack[trackIndex + 1].y,
      farFront
    );

    let p1 = MathCalc.multPointMatrix(v1, cameraView);
    let p2 = MathCalc.multPointMatrix(v2, cameraView);

    let angle = Math.atan2(p2.y - p1.y, p2.x - p1.x);

    return angle;
  }

  getScale(trackIndex, distance) {
    let cameraView = new Matrix4(Matrix4.Identity);
    cameraView.d2 = 10 * Math.sin(this.#cameraRotation);
    cameraView.d1 = 10 * Math.cos(this.#cameraRotation);

    MathCalc.initProjectionMatrix(-110, 0.1, 0.4, cameraView);
    let farFront = 0.5 + this.#far;

    let farCurrent = this.calculateFar(distance);

    let currentTrack = this.#tracks[this.#trackIndex];
    const v1 = new Vec3(
      currentTrack[trackIndex].x,
      currentTrack[trackIndex].y,
      farFront
    );
    const v2 = new Vec3(
      currentTrack[trackIndex + 1].x,
      currentTrack[trackIndex + 1].y,
      farFront
    );

    let p1 = MathCalc.multPointMatrix(v1, cameraView);
    let p2 = MathCalc.multPointMatrix(v2, cameraView);

    const v11 = new Vec3(
      currentTrack[trackIndex].x,
      currentTrack[trackIndex].y,
      farCurrent
    );
    const v22 = new Vec3(
      currentTrack[trackIndex + 1].x,
      currentTrack[trackIndex + 1].y,
      farCurrent
    );

    let p11 = MathCalc.multPointMatrix(v11, cameraView);
    let p22 = MathCalc.multPointMatrix(v22, cameraView);

    let length1 = Math.sqrt(
      (p1.x - p2.x) * (p1.x - p2.x) + (p1.y - p2.y) * (p1.y - p2.y)
    );
    let length11 = Math.sqrt(
      (p11.x - p22.x) * (p11.x - p22.x) + (p11.y - p22.y) * (p11.y - p22.y)
    );

    return length11 / length1;
  }

  get slotCount() {
    return 1;
  }

  get isTrackLoop() {
    let currentTrack = this.#tracks[this.#trackIndex];
    return (
      currentTrack[0].x === currentTrack[currentTrack.length - 1].x &&
      currentTrack[0].y === currentTrack[currentTrack.length - 1].y
    );
  }

  nextLeftSlot(slotIndex) {
    slotIndex--;
    if (slotIndex < 0) {
      slotIndex = this.isTrackLoop ? this.slotCount - 1 : 0;
    }
    return slotIndex;
  }

  nextRightSlot(slotIndex) {
    slotIndex++;
    if (slotIndex > this.slotCount - 1) {
      slotIndex = this.isTrackLoop ? 0 : this.slotCount - 1;
    }
    return slotIndex;
  }

  validateSlot(slotIndex) {
    return slotIndex >= this.slotCount ? 0 : slotIndex;
  }

  set currentSlot(slotIndex) {
    this.#highlightSlot = slotIndex;
  }

  get far() {
    return this.#far;
  }
}
