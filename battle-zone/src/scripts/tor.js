import * as PIXI from "pixi.js";
import * as MathCalc from "./mathCalculations.js";
import { Vec3, Matrix4 } from "@jingwood/graphics-math";
import { VectorsData } from "./vectorsData.js";
import { Landscape } from "./landscape.js";
import { Hud } from "./hud.js";
import { e, tan } from "mathjs";
import { VectorsExplosionTank } from "./explosion.js";
import { sound } from "@pixi/sound";
sound.add("czolg", "assets/czolg.mp3");
sound.add("shot", "assets/shot.mp3");
sound.add("something", "assets/something.mp3");
sound.add("radar", "assets/radar.mp3");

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
  #missile;
  #reloadTime = 50;
  #bullet;
  #enemyBullets = new Set();
  #explosion;
  #explosionTank;
  #explosionMissile;
  #lifeCount = 4;
  #score;
  #timerFlicking = 0;
  #levelUp;
  #radarCount = 0;
  #tankOne = VectorsData[0];
  #radar = VectorsData[1];
  #rocket = VectorsData[2];
  #ufoGeometry = VectorsData[3];
  #tankTwo = VectorsData[4];
  #blockOne = VectorsData[5];
  #blockTwo = VectorsData[6];
  #pyramidOne = VectorsData[7];
  #pyramidTwo = VectorsData[8];
  #bulletGeometry = VectorsData[9];
  #gameLevel = 0;

  #arena = new Set();
  #playerPosition = new Vec3(0, 0, 0);
  #playerRotation = 0;
  #playerExplosion = 0;
  #lifeText;

  constructor(workingArea, stage, lifeText) {
    this.#position = { x: workingArea.width / 2, y: workingArea.height / 2 };
    this.#graphics = new PIXI.Graphics();
    this.#stage = stage;
    this.#lifeText = lifeText;
    this.generateArena();
    this.#explosionTank = {
      position: new Vec3(0, 0, 0),
      visible: true,
      currentFrame: 0,
    };
    this.#explosionMissile = {
      position: new Vec3(0, 0, 0),
      visible: true,
      currentFrame: 0,
    };
    this.#hud = {
      visible: true,
    };
    this.#missile = {
      geometry: this.#rocket,
      position: new Vec3(100, 0, 100),
      rotation: 0,
      targetRotation: 0,
      visible: true,
      targetRotation: 0,
      state: "rotation",
      stateCount: 50,
      zygzak: 30,
      readyToShowCount: 0,
    };
    this.#tank = {
      geometry: this.#tankOne,
      position: new Vec3(100, 0, 100),
      rotation: 0,
      targetRotation: 0,
      state: "rotation",
      stateCount: 50,
      reloadCount: 150,
      visible: true,
      isAdvanced: false,
    };
    this.#ufo = {
      geometry: this.#ufoGeometry,
      position: new Vec3(100, 0, 100),
      direction: true,
      deadCount: 0,
      visible: true,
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

    for (let index = 0; index < 100; index++) {
      let elementIndex = Math.floor(Math.random() * 4);
      elementIndex = elementIndex % 4;
      let x = Math.random() * 500 - 150;
      let z = Math.random() * 500 - 150;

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

  set score(value) {
    this.#score = value;
  }

  get score() {
    return this.#score;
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

  get tank() {
    return this.#tank;
  }

  get ufo() {
    return this.#ufo;
  }

  get hud() {
    return this.#hud.graphics;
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
    this.#lifeText.text = "".padStart(this.#lifeCount, "♡");
    this.#graphics.clear();
    this.#cameraRotation += 0.01;
    this.#objectRotation++;
    this.#reloadTime =
      this.#reloadTime > 0 ? this.#reloadTime - 1 : this.#reloadTime;
    this.collisionTankAndUfo(this.#bullet, 1.5);

    let mr = new Matrix4().loadIdentity();
    mr.rotateY(this.#objectRotation * 4);
    let radar = this.calculateGeometry(
      VectorsData[1],
      new Vec3(-70, 60, 0),
      mr
    );

    let renderedObject = 0;
    mr = new Matrix4().loadIdentity();
    mr.rotateY(this.#playerRotation);

    let tr = new Matrix4().loadIdentity();
    tr.rotateY(-this.#playerRotation);

    this.drawExplosion(mr);
    this.drawUfo(mr);
    this.drawTank(mr);
    this.drawBullets(mr);
    this.drawMissile(mr);
    if (this.#playerExplosion > 0) {
      this.#playerExplosion--;
      this.#hud.move("damage");
    } else {
      this.#hud.move(this.#isTargetInCross ? "cross-hit" : "cross");
    }

    this.drawExplosionTank(mr, this.#explosionTank, true);
    this.drawExplosionTank(mr, this.#explosionMissile, false);

    this.#currentColor = 0xff22ff;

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

    if (this.#playerExplosion <= 0 && this.hasPlayerLifes()) {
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
              this.#playerPosition = this.#playerPosition.add(
                new Vec3(0, 0, z)
              );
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

      if (this.readKeyPress("x")) {
        this.initializeTank();
        this.initializeMissile();
      }

      if (this.readKeyPress(" ") && this.#reloadTime === 0) {
        console.log("shot");
        sound.play("shot", { volume: 1, speed: 1 });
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
        this.#bullet.rotation = this.#playerRotation;
      }
    }

    if (
      this.collisionObject2Object(
        this.#playerPosition,
        this.#tank.position,
        3
      ) &&
      this.#playerExplosion <= 0
    ) {
      this.#playerExplosion = 64;
      this.#tank.visible = false;
      this.#explosionTank.visible = true;
      this.#explosionTank.position = new Vec3(this.#tank.position);
      sound.play("shot", { volume: 2, speed: 0.6 });
      this.#lifeCount = this.#lifeCount - 1;
      console.log(`zycia: ${this.#lifeCount}`);
    }

    if (
      this.collisionObject2Object(
        this.#playerPosition,
        this.#missile.position,
        3
      ) &&
      this.#playerExplosion <= 0 &&
      this.#missile.visible
    ) {
      this.#missile.visible = false;
      this.#explosionMissile.visible = true;
      this.#explosionMissile.position = new Vec3(this.#missile.position);
      sound.play("shot", { volume: 2, speed: 0.6 });
      this.#playerExplosion = 64;
      this.#lifeCount = this.#lifeCount - 1;
      console.log(`zycia: ${this.#lifeCount}`);
    }
    this.collisionEnemyBullets();

    if (this.#tank.visible && this.hasPlayerLifes()) {
      let radarPoint = this.#tank.position.sub(this.#playerPosition);
      radarPoint = radarPoint.div(300).mul(60);
      let radarRotation = new Matrix4(Matrix4.Identity);
      radarRotation.rotateY(this.#playerRotation - 180);
      radarPoint = radarPoint.mulMat(radarRotation);
      if (radarPoint.length() < 65 && this.#lifeCount > 0) {
        this.#radarCount++;
        if (this.#radarCount % 50 === 0) {
          sound.play("radar", { volume: 0.1, speed: 0.8 });
        }

        this.#graphics.lineStyle(4, 0xffffff, 1);
        this.#graphics.drawCircle(400 + radarPoint.x, 70 + radarPoint.z, 1.5);
      }
    }
  }

  addEnemyBullet(rotation, position) {
    let z = Math.sin((rotation / 360) * 2 * Math.PI) * -1;
    let x = Math.cos((rotation / 360) * 2 * Math.PI) * -1;

    let bullet = {
      position: new Vec3(position),
      visible: true,
      direction: new Vec3(x * 1, 0, z * 1),
      rotation: (rotation + 90) % 360,
    };

    bullet.position.y = -50;

    this.#enemyBullets.add(bullet);
  }

  drawBullets(mr) {
    this.handleSingleBullet(mr, this.#bullet);
    this.#enemyBullets.forEach((b) => {
      this.handleSingleBullet(mr, b);
      if (!b.visible) {
        this.#enemyBullets.delete(b);
      }
    });
  }

  handleSingleBullet(mr, bullet) {
    if (!bullet.visible) {
      return;
    }

    let tr = new Matrix4().loadIdentity();
    tr.rotateY(bullet.rotation);
    let bulletRotated = this.calculateGeometry(
      this.#bulletGeometry,
      new Vec3(0, 0, 0),
      tr,
      false
    );

    bullet.position = bullet.position.add(bullet.direction);
    if (bullet.position.sub(this.#playerPosition).length() > 200) {
      bullet.visible = false;
      return;
    }

    if (this.collisionRockCheck(bullet.position, 1)) {
      this.simpleExplosion(bullet.position);
      bullet.visible = false;
      return;
    }

    let p = new Vec3(bullet.position);
    p = p.sub(this.#playerPosition);
    p = p.mulMat(mr);

    this.drawObject(this.#graphics, bulletRotated, p);
  }

  simpleExplosion(position) {
    this.#explosion.position = new Vec3(position);
    this.#explosion.visible = true;
    this.#explosion.couter = 0;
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

  collisionEnemyBullets() {
    this.#enemyBullets.forEach((b) => {
      if (this.collisionRockCheck(b.position, 1)) {
        this.simpleExplosion(b.position);
        this.#enemyBullets.delete(b);
        return;
      }
      if (
        this.collisionObject2Object(b.position, this.#playerPosition, 2) &&
        this.#playerExplosion <= 0
      ) {
        this.#enemyBullets.delete(b);
        sound.play("shot", { volume: 2, speed: 0.6 });
        this.#playerExplosion = 64;
        this.#lifeCount = this.#lifeCount - 1;
        console.log(`zycia: ${this.#lifeCount}`);
      }
    });
  }

  collisionTankAndUfo(bullet, sensitiveRadius) {
    if (!bullet.visible) {
      return;
    }
    let position = new Vec3(bullet.position);
    position.y = 0;
    if (this.#tank.position.sub(position).length() < sensitiveRadius && this.#tank.visible) {
      console.log("trafiony czolg");
      sound.play("shot", { volume: 1, speed: 0.6 });
      this.#tank.visible = false;
      this.#explosionTank.visible = true;
      this.#explosionTank.position = new Vec3(this.#tank.position);
      this.#score += this.#tank.isAdvanced ? 3000 : 1000;
      bullet.visible = false;
      return true;
    }
    if (this.#ufo.position.sub(position).length() < sensitiveRadius) {
      console.log("trafione ufo");
      sound.play("shot", { volume: 1, speed: 0.6 });
      this.simpleExplosion(this.#ufo.position);
      this.#score = this.#score + 5000;
      bullet.visible = false;
      this.#ufo.deadCount = 1;
      return true;
    }
    if (this.#missile.position.sub(position).length() < sensitiveRadius && this.#missile.visible) {
      console.log("pocisk trafiony");
      sound.play("shot", { volume: 1, speed: 0.6 });
      this.#missile.visible = false;
      this.#explosionMissile.visible = true;
      this.#explosionMissile.position = new Vec3(this.#missile.position);
      this.#score += 2000;
      bullet.visible = false;
      return true;
    }
  }

  drawMissile(mr) {
    this.moveMissile();
    this.#currentColor = 0xffffff;
    if (!this.#missile.visible) {
      return;
    }
    let tr = new Matrix4().loadIdentity();
    tr.rotateY(-this.#playerRotation + this.#missile.rotation + 180);
    let tankRotated = this.calculateGeometry(
      this.#missile.geometry,
      new Vec3(0, 30, 0),
      tr,
      false
    );

    let p = new Vec3(this.#missile.position);
    p = p.sub(this.#playerPosition);
    p = p.mulMat(mr);
    if (p.z >= 5) {
      let mr = new Matrix4().loadIdentity();
      mr.rotateY(this.#objectRotation * 4);
      this.#isTargetInCross = this.drawObject(this.#graphics, tankRotated, p);
    }
  }

  drawUfo(mr) {
    this.#currentColor = 0xffffff;
    if (this.#ufo.deadCount > 0) {
      this.#ufo.deadCount++;
      if (this.#ufo.deadCount >= 30) {
        this.#ufo.visible = false;
        if (this.#ufo.deadCount >= 500) {
          this.#ufo.deadCount = 0;
          this.#ufo.visible = true;
        }
      }
      const colors = [0xfeeb77, 0xffffff, 0x00ffff, 0xff0f0f];
      this.#currentColor = colors[(this.#ufo.deadCount / 4) % 4];
      // if (this.#ufo.deadCount === 30) {
      //   this.#currentColor = 0xffffff;
      // }
    }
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
      if (this.#ufo.visible) {
        this.drawObject(this.#graphics, ufoRotated, p);
      }
    }
  }

  initializeTank() {
    this.#gameLevel++;
    if (this.#gameLevel >= 200) {
      this.#gameLevel = 200;
    }
    let positionFree = false;
    while (!positionFree) {
      let initRotation = Math.random() * 180 - 90 + this.#playerRotation;
      let distance = 130;

      let position = new Vec3(0, 0, distance);
      let mr = new Matrix4().loadIdentity();
      mr.rotateY(-initRotation);
      position = position.mulMat(mr).add(this.#playerPosition);

      this.#tank.position = position;
      this.#tank.readyToShowCount = 50;
      positionFree = !this.collisionRockCheck(position, 2);
    }
    let isAdvancedTank = Math.random() < (this.#gameLevel / 200);
    this.#tank.geometry = isAdvancedTank ? this.#tankTwo : this.#tankOne;
    this.#tank.isAdvanced = isAdvancedTank;

  }

  initializeMissile() {
    //if (this.#missile.readyToShowCount <= 0) {
    let initRotation = this.#playerRotation;
    let distance = 130;
    sound.play("something", { volume: 0.4, speed: 3, start: 0.7 });

    let position = new Vec3(0, 0, distance);
    let mr = new Matrix4().loadIdentity();
    mr.rotateY(-initRotation);
    position = position.mulMat(mr).add(this.#playerPosition);

    this.#missile.position = position;
    this.#missile.readyToShowCount = 1500 - this.#gameLevel * 3;
    this.#missile.visible = true;
    //}
  }

  moveMissile() {
    if (!this.#missile.visible) {
      this.#missile.readyToShowCount--;
      if (this.#missile.readyToShowCount < 0) {
        this.initializeMissile();
      }
    }
    if (!this.#missile.visible) {
      return;
    }
    this.#missile.stateCount--;
    if (this.#missile.stateCount < 0) {
      this.#missile.stateCount = 15;
      switch (this.#missile.state) {
        case "rotation":
          this.#missile.state = "move";
          break;

        default:
          this.#missile.state = "rotation";
          let direction = this.#missile.position.sub(this.#playerPosition);
          this.#missile.targetRotation =
            (Math.atan2(direction.z, direction.x) * 180) / Math.PI;
          if (direction.length() > 30) {
            this.#missile.targetRotation += this.#missile.zygzak;
          }
          this.#missile.zygzak = -this.#missile.zygzak;
          this.#missile.stateCount = 150;

          break;
      }
      // console.log(`dx: ${direction.x} dz: ${direction.z}`);
      console.log(
        `target: ${this.#missile.targetRotation} c: ${this.#missile.rotation
        } sc: ${this.#missile.stateCount} s: ${this.#missile.state}`
      );
    }

    this.#missile.reloadCount--;
    if (this.#missile.reloadCount < 0) {
      this.#missile.reloadCount = this.#missile.isAdvanced ? 150 : 300;
      this.addEnemyBullet(this.#missile.rotation, this.#missile.position);
    }
    let rotationSpeed = 4;
    let moveSpeed = 0.7;

    switch (this.#missile.state) {
      case "rotation":
        if (
          Math.abs(this.#missile.rotation - this.#missile.targetRotation) > 4
        ) {
          this.#missile.rotation +=
            this.#missile.rotation - this.#missile.targetRotation < 0
              ? rotationSpeed
              : -rotationSpeed;
        } else {
          this.#missile.stateCount = 0;
        }
        break;
      default:
        let normalizedRotation = (360 + this.#missile.rotation) % 360;
        let z = Math.sin((normalizedRotation / 360) * 2 * Math.PI) * moveSpeed;
        let x = Math.cos((normalizedRotation / 360) * 2 * Math.PI) * moveSpeed;
        let newPosition = this.#missile.position.sub(new Vec3(x, 0, z));
        //if (!this.collisionRockCheck(newPosition, 2)) {
        this.#missile.position = newPosition;
        //} else {
        //  this.#missile.state = "rotation";
        //  this.#missile.targetRotation = this.#missile.targetRotation + 90;
        //}
        break;
    }
  }

  moveTank() {
    if (this.#tank.readyToShowCount > 0) {
      this.#tank.readyToShowCount--;
      if (this.#tank.readyToShowCount === 0) {
        this.#tank.visible = true;
      }
    }

    if (!this.#tank.visible) {
      return;
    }
    this.#tank.stateCount--;
    if (this.#tank.stateCount < 0) {
      this.#tank.stateCount = 50;
      switch (this.#tank.state) {
        case "rotation":
          this.#tank.state = "move";
          break;

        default:
          this.#tank.state = "rotation";
          let direction = this.#tank.position.sub(this.#playerPosition);
          this.#tank.targetRotation =
            (Math.atan2(direction.z, direction.x) * 180) / Math.PI;
          this.#tank.stateCount = 150;

          break;
      }
      // console.log(`dx: ${direction.x} dz: ${direction.z}`);
      console.log(
        `target: ${this.#tank.targetRotation} c: ${this.#tank.rotation}`
      );
    }

    this.#tank.reloadCount--;
    if (this.#tank.reloadCount < 0) {
      this.#tank.reloadCount = this.#tank.isAdvanced ? (210 - this.#gameLevel) : (350 - this.#gameLevel);
      this.addEnemyBullet(this.#tank.rotation, this.#tank.position);
    }
    let rotationSpeed = this.#tank.isAdvanced ? 1.2 : 0.8;
    let moveSpeed = this.#tank.isAdvanced ? 0.8 : 0.2;

    switch (this.#tank.state) {
      case "rotation":
        if (Math.abs(this.#tank.rotation - this.#tank.targetRotation) > 1) {
          this.#tank.rotation +=
            this.#tank.rotation - this.#tank.targetRotation < 0
              ? rotationSpeed
              : -rotationSpeed;
        } else {
          this.#tank.state = "move";
        }
        break;
      default:
        let normalizedRotation = (360 + this.#tank.rotation) % 360;
        let z = Math.sin((normalizedRotation / 360) * 2 * Math.PI) * moveSpeed;
        let x = Math.cos((normalizedRotation / 360) * 2 * Math.PI) * moveSpeed;
        let newPosition = this.#tank.position.sub(new Vec3(x, 0, z));
        if (!this.collisionRockCheck(newPosition, 2)) {
          this.#tank.position = newPosition;
        } else {
          this.#tank.state = "rotation";
          this.#tank.targetRotation = this.#tank.targetRotation + 90;
        }
        break;
    }
  }

  drawTank(mr) {
    this.moveTank();
    this.#currentColor = 0xffffff;
    if (!this.#tank.visible) {
      return;
    }
    let tr = new Matrix4().loadIdentity();
    tr.rotateY(-this.#playerRotation + this.#tank.rotation);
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

  drawExplosionTank(mr, explosion, isTank) {
    if (!explosion.visible) {
      return;
    }

    this.#currentColor = 0xffffff;
    explosion.currentFrame = explosion.currentFrame + 1;
    if (explosion.currentFrame > 14) {
      explosion.visible = false;
      explosion.currentFrame = 0;
      if (isTank) {
        this.initializeTank();
      }
      return;
    }
    let p = new Vec3(explosion.position);
    p = p.sub(this.#playerPosition);
    p = p.mulMat(mr);
    if (p.z >= 5) {
      let mr = new Matrix4().loadIdentity();
      this.drawObject(
        this.#graphics,
        VectorsExplosionTank[Math.floor(explosion.currentFrame / 5)],
        p
      );
    }
  }

  drawExplosion(mr) {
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

  collisionObject2Object(positionA, positionB, sensitiveRadius) {
    positionA = new Vec3(positionA);
    positionA.y = 0;
    positionB = new Vec3(positionB);
    positionB.y = 0;

    if (positionA.sub(positionB).length() < sensitiveRadius) {
      return true;
    }
    return false;
  }

  set lifeCount(value) {
    this.#lifeCount = value;
  }

  get lifeCount() {
    return this.#lifeCount;
  }

  hasPlayerLifes() {
    return this.#lifeCount > 0 || this.#playerExplosion > 0;
  }

  initializerGame() {
    this.#lifeCount = 4;
    this.#reloadTime = 50;
    this.#score = 0;
    this.#enemyBullets.clear();
    this.#gameLevel
    this.#missile.readyToShowCount = 1500;
    this.#missile.visible = false;
  }
}
