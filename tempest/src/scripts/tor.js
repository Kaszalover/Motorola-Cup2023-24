import * as PIXI from "pixi.js";
import * as MathCalc from "./mathCalculations.js";
import { Vec3, Matrix4 } from "@jingwood/graphics-math";

import { Fllipper } from "./flliper";
import { Tankers } from "./tankers";
import { Spikers } from "./spikers";
import { Fuseball } from "./fuseball";

import { Net } from "./net"

export class Tor {
  #graphics;
  #position;
  #cameraRotation = 0;
  #highlightSlot = 1;
  #far = 1;
  #trackIndex = 0;
  #tracks;
  #nets = [];
  #stage;
  #opponents = new Set();
  #levelOpponents = new Set();
  #maxLevelOpponentsCount = 3;

  #currentColor = 0xffffff;
  #timerFlicking = 0;
  #levelUp;


  constructor(workingArea, stage) {
    this.#position = { x: workingArea.width / 2, y: workingArea.height / 2 };
    this.#graphics = new PIXI.Graphics();
    this.#stage = stage;
    this.#tracks = this.initTracks();

    this.buildTrack(this.#graphics);

    this.resetNets();
    document.addEventListener("keydown", (e) => {
      if (e.key !== "ArrowUp") {
        return;
      }
      // this.#trackIndex++;
      // if (this.#trackIndex > 15) {
      //   this.#trackIndex = 0;
      // }
      // console.log(`tor nr: ${this.#trackIndex}`);
      // this.resetNets();

    });
  }

  set trackIndex(newTrackIndex) {
    this.#trackIndex = newTrackIndex;
    if (this.#trackIndex > 18) {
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

  resetNets() {
    this.#nets.forEach((net) => {
      this.#stage.removeChild(net.graphics);
    });
    this.#nets = [];

    for (let index = 0; index < this.slotCount; index++) {
      let net = new Net(this, index);
      this.#nets[index] = net;
      this.#stage.addChild(net.graphics);
    }
  }

  get nets() {
    return this.#nets;
  }

  getNet(slot) {
    if (slot > this.slotCount - 1) {
      slot = 0;
    }
    return this.#nets[slot];
  }

  levelUp() {
    this.#levelUp = 40;
    this.#maxLevelOpponentsCount++;
  }

  set maxLevelOpponentsCount(maxLevelOpponentsCount) {
    this.#maxLevelOpponentsCount = maxLevelOpponentsCount
  }


  get maxLevelOpponentsCount() {
    return this.#maxLevelOpponentsCount;
  }

  buildTrack(graphics) {
    let currentTrack = this.#tracks[this.#trackIndex];
    graphics.clear();
    graphics.lineStyle(2, this.#currentColor, 0.5);
    //graphics.lineStyle(2, 0xfeeb77, 1);
    graphics.drawCircle(0, 0, 1);
    this.#cameraRotation += 0.01;

    let cameraView = new Matrix4(Matrix4.Identity);
    cameraView.d2 = 10 * Math.sin(this.#cameraRotation);
    cameraView.d1 = 10 * Math.cos(this.#cameraRotation);

    MathCalc.initProjectionMatrix(-110, 0.1, 0.4, cameraView);

    if (this.#levelUp > 0) {
      if (this.#levelUp > 20) {
        this.#far -= 0.5;
        this.#levelUp--;
        if (this.#levelUp == 20) {
          this.#far = 30;
          this.trackIndex++;
          this.resetNets();
        }
      } else {
        this.#far -= 1.45;
        this.#levelUp--;
      }
      /*
      if (this.#far < -8) {
        this.#far = 30;
      }
      */
    }
    //this.#far = 1;
    for (let index = 0; index < currentTrack.length - 1; index++) {
      let farFront = 0.5 + this.#far;
      let farBack = 8 + this.#far;
      if (farFront < 0) {
        farFront = 0.1;
      }
      if (farBack < 0) {
        farBack = 0.1;
      }

      graphics.lineStyle(2, this.#currentColor, 0.5);
      if (index == this.#highlightSlot) {
        graphics.lineStyle(2, 0xfeeb77, 1);
      }
      const v1 = new Vec3(
        currentTrack[index].x,
        currentTrack[index].y,
        farFront
      );
      const v2 = new Vec3(
        currentTrack[index + 1].x,
        currentTrack[index + 1].y,
        farFront
      );
      const v3 = new Vec3(
        currentTrack[index + 1].x,
        currentTrack[index + 1].y,
        farBack
      );
      const v4 = new Vec3(
        currentTrack[index].x,
        currentTrack[index].y,
        farBack
      );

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

  initializeLevelOpponents() {

    for (let index = 0; index < this.#maxLevelOpponentsCount; index++) {
      let opponentIndex = Math.random() * 10;
      opponentIndex = opponentIndex > 3 ? 3 : opponentIndex;
      opponentIndex = Math.floor(opponentIndex);

      let opponent;
      switch (opponentIndex) {
        case 0:
          opponent = new Fuseball(this);
          break;
        case 1:
          opponent = new Tankers(this, -1);
          break;
        case 2:
          opponent = new Spikers(this);
          break;
        case 3:
          opponent = new Fllipper(this, 1, 10);
          break;

        default:
          break;
      }
      this.#levelOpponents.add(opponent);
    }
    this.updateLevelOpponents();
  }

  get isLevelEmpty() {
    return (this.#opponents.size === 0) && (this.#levelOpponents.size === 0);
  }

  updateLevelOpponents() {
    let maxOpponentsNumberAtLevel = 6;
    maxOpponentsNumberAtLevel -= this.#opponents.size;
    this.#levelOpponents.forEach((o) => {

      if (maxOpponentsNumberAtLevel < 0) {
        return;
      }
      maxOpponentsNumberAtLevel--;

      this.#opponents.add(o);
      this.#levelOpponents.delete(o);
      this.#stage.addChild(o.graphics);
    });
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
    this.updateLevelOpponents();
    this.buildTrack(this.#graphics);
    this.#nets.forEach((net) => { net.move(); })
    this.#graphics.x = this.#position.x;
    this.#graphics.y = this.#position.y;
    if (this.#timerFlicking > 0) {
      this.#timerFlicking--;
      const colors = [0xfeeb77, 0xffffff, 0x00ffff, 0xff0f0f];
      this.#currentColor = colors[(this.#timerFlicking / 4) % 4];
      if (this.#timerFlicking === 0) {
        this.#currentColor = 0xffffff;
      }
    };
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
    let farFront = 0.5 + 0.5;
    let farBack = 8 + 0.5;
    let result = - (this.#far - farFront) / (farBack - farFront) * 10;
    return result;
  }

  getPosition(trackIndex, distance, edge) {
    let cameraView = new Matrix4(Matrix4.Identity);
    cameraView.d2 = 10 * Math.sin(this.#cameraRotation);
    cameraView.d1 = 10 * Math.cos(this.#cameraRotation);

    MathCalc.initProjectionMatrix(-110, 0.1, 0.4, cameraView);
    let farFront = 0.5 + this.#far;

    farFront = this.calculateFar(distance);
    if (farFront < 0) {
      farFront = 0.1;
    }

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
    let farFront = 0.5 + 1;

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
    return this.#tracks[this.#trackIndex].length - 1;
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

  clearOpponents() {
    this.#opponents.forEach((o) => {
      this.#stage.removeChild(o.graphics);
      o.clearBullets();

    });
    this.#opponents.clear();
    this.#levelOpponents.clear();
  }

  initTracks() {

    let pattern = [
      //1
      [
        { x: 1370, y: 295 },
        { x: 1605, y: 360 },
        { x: 1820, y: 515 },
        { x: 1970, y: 755 },
        { x: 2025, y: 1035 },
        { x: 1970, y: 1305 },
        { x: 1820, y: 1540 },
        { x: 1605, y: 1700 },
        { x: 1370, y: 1760 },
        { x: 1125, y: 1700 },
        { x: 905, y: 1540 },
        { x: 760, y: 1305 },
        { x: 710, y: 1035 },
        { x: 765, y: 755 },
        { x: 900, y: 515 },
        { x: 1120, y: 360 },
        { x: 1370, y: 295 },
      ],
      //2
      [
        { x: 770, y: 472 },
        { x: 1089, y: 472 },
        { x: 1374, y: 472 },
        { x: 1667, y: 472 },
        { x: 1946, y: 472 },
        { x: 1946, y: 806 },
        { x: 1943, y: 1131 },
        { x: 1946, y: 1437 },
        { x: 1946, y: 1798 },
        { x: 1652, y: 1798 },
        { x: 1366, y: 1798 },
        { x: 1078, y: 1789 },
        { x: 770, y: 1798 },
        { x: 770, y: 1463 },
        { x: 770, y: 1117 },
        { x: 770, y: 806 },
        { x: 770, y: 472 },
      ],
      [
        { x: 1370, y: 650 },
        { x: 1650, y: 400 },
        { x: 1900, y: 515 },
        { x: 1990, y: 755 },
        { x: 1995, y: 1035 },
        { x: 1875, y: 1305 },
        { x: 1760, y: 1540 },
        { x: 1600, y: 1700 },
        { x: 1370, y: 1850 },
        { x: 1125, y: 1700 },
        { x: 905, y: 1540 },
        { x: 760, y: 1305 },
        { x: 710, y: 1035 },
        { x: 710, y: 755 },
        { x: 800, y: 515 },
        { x: 1050, y: 400 },
        { x: 1370, y: 650 },
      ],

      //3
      [
        { x: 1035, y: 330 },
        { x: 1365, y: 328 },
        { x: 1695, y: 330 },
        { x: 1695, y: 700 },
        { x: 2020, y: 700 },
        { x: 2020, y: 1065 },
        { x: 2020, y: 1430 },
        { x: 1695, y: 1430 },
        { x: 1695, y: 1800 },
        { x: 1365, y: 1800 },
        { x: 1035, y: 1800 },
        { x: 1035, y: 1430 },
        { x: 710, y: 1430 },
        { x: 710, y: 1065 },
        { x: 710, y: 700 },
        { x: 1035, y: 700 },
        { x: 1035, y: 330 },
      ],

      //4
      [
        { x: 729, y: 619 },
        { x: 985, y: 540 },
        { x: 1238, y: 674 },
        { x: 1471, y: 674 },
        { x: 1721, y: 541 },
        { x: 1994, y: 619 },
        { x: 2186, y: 850 },
        { x: 2186, y: 1185 },
        { x: 2011, y: 1415 },
        { x: 1741, y: 1482 },
        { x: 1471, y: 1342 },
        { x: 1238, y: 1342 },
        { x: 1011, y: 1482 },
        { x: 743, y: 1415 },
        { x: 551, y: 1185 },
        { x: 551, y: 850 },
        { x: 729, y: 619 },
      ],

      //5
      [
        { x: 1250, y: 300 },
        { x: 1480, y: 300 },
        { x: 1550, y: 580 },
        { x: 1740, y: 800 },
        { x: 2020, y: 880 },
        { x: 2020, y: 1170 },
        { x: 1740, y: 1250 },
        { x: 1550, y: 1470 },
        { x: 1480, y: 1750 },
        { x: 1250, y: 1750 },
        { x: 1180, y: 1470 },
        { x: 990, y: 1250 },
        { x: 710, y: 1170 },
        { x: 710, y: 880 },
        { x: 990, y: 800 },
        { x: 1180, y: 580 },
        { x: 1250, y: 300 },
      ],

      //6
      [
        { x: 1370, y: 345 },
        { x: 1500, y: 625 },
        { x: 1625, y: 910 },
        { x: 1750, y: 1200 },
        { x: 1890, y: 1500 },
        { x: 2015, y: 1790 },
        { x: 1795, y: 1790 },
        { x: 1585, y: 1790 },
        { x: 1365, y: 1790 },
        { x: 1145, y: 1790 },
        { x: 925, y: 1790 },
        { x: 711, y: 1789 },
        { x: 845, y: 1495 },
        { x: 970, y: 1205 },
        { x: 1095, y: 915 },
        { x: 1230, y: 620 },
        { x: 1370, y: 345 },
      ],

      //7
      [
        { x: 800, y: 500 },
        { x: 1200, y: 430 },
        { x: 1370, y: 800 },
        { x: 1540, y: 430 },
        { x: 1940, y: 500 },
        { x: 2010, y: 900 },
        { x: 1640, y: 1070 },
        { x: 2010, y: 1240 },
        { x: 1940, y: 1640 },
        { x: 1540, y: 1710 },
        { x: 1540, y: 1710 },
        { x: 1370, y: 1340 },
        { x: 1200, y: 1710 },
        { x: 800, y: 1640 },
        { x: 730, y: 1240 },
        { x: 1100, y: 1070 },
        { x: 730, y: 900 },
        { x: 800, y: 500 },
      ],

      //8
      [
        { x: 2010, y: 400 },
        { x: 1930, y: 605 },
        { x: 1850, y: 810 },
        { x: 1770, y: 1015 },
        { x: 1690, y: 1220 },
        { x: 1610, y: 1425 },
        { x: 1530, y: 1630 },
        { x: 1450, y: 1833 },
        { x: 1280, y: 1833 },
        { x: 1200, y: 1630 },
        { x: 1120, y: 1425 },
        { x: 1040, y: 1220 },
        { x: 960, y: 1015 },
        { x: 880, y: 810 },
        { x: 800, y: 605 },
        { x: 720, y: 400 },
      ],

      //9
      [
        { x: 2320, y: 600 },
        { x: 2320, y: 900 },
        { x: 2050, y: 900 },
        { x: 2050, y: 1200 },
        { x: 1780, y: 1200 },
        { x: 1780, y: 1500 },
        { x: 1510, y: 1500 },
        { x: 1510, y: 1800 },
        { x: 1240, y: 1800 },
        { x: 1240, y: 1500 },
        { x: 1240, y: 1500 },
        { x: 970, y: 1500 },
        { x: 970, y: 1200 },
        { x: 700, y: 1200 },
        { x: 700, y: 900 },
        { x: 430, y: 900 },
        { x: 430, y: 600 },
      ],

      //10
      [
        { x: 2011, y: 355 },
        { x: 2011, y: 600 },
        { x: 2011, y: 804 },
        { x: 2011, y: 1090 },
        { x: 1987, y: 1320 },
        { x: 1871, y: 1544 },
        { x: 1705, y: 1708 },
        { x: 1462, y: 1794 },
        { x: 1266, y: 1794 },
        { x: 1033, y: 1708 },
        { x: 865, y: 1544 },
        { x: 751, y: 1320 },
        { x: 709, y: 1090 },
        { x: 717, y: 804 },
        { x: 717, y: 600 },
        { x: 717, y: 355 },
      ],

      //11
      [
        { x: 2370, y: 1400 },
        { x: 2245, y: 1400 },
        { x: 2120, y: 1400 },
        { x: 1995, y: 1400 },
        { x: 1870, y: 1400 },
        { x: 1745, y: 1400 },
        { x: 1620, y: 1400 },
        { x: 1495, y: 1400 },
        { x: 1370, y: 1400 },
        { x: 1245, y: 1400 },
        { x: 1120, y: 1400 },
        { x: 995, y: 1400 },
        { x: 870, y: 1400 },
        { x: 745, y: 1400 },
        { x: 620, y: 1400 },
        { x: 495, y: 1400 },
        { x: 370, y: 1400 },
      ],

      //12
      [
        { x: 836, y: 397 },
        { x: 1157, y: 373 },
        { x: 1328, y: 688 },
        { x: 1370, y: 1014 },
        { x: 1403, y: 688 },
        { x: 1576, y: 373 },
        { x: 1891, y: 397 },
        { x: 2011, y: 731 },
        { x: 2011, y: 1099 },
        { x: 1915, y: 1431 },
        { x: 1694, y: 1671 },
        { x: 1370, y: 1776 },
        { x: 1044, y: 1671 },
        { x: 804, y: 1431 },
        { x: 710, y: 1099 },
        { x: 710, y: 731 },
        { x: 836, y: 397 },
      ],

      //13
      [
        { x: 1000, y: 700 },
        { x: 1050, y: 380 },
        { x: 1370, y: 530 },
        { x: 1690, y: 380 },
        { x: 1740, y: 700 },
        { x: 2040, y: 780 },
        { x: 1910, y: 1120 },
        { x: 2040, y: 1460 },
        { x: 1740, y: 1540 },
        { x: 1690, y: 1860 },
        { x: 1370, y: 1700 },
        { x: 1050, y: 1860 },
        { x: 1000, y: 1540 },
        { x: 700, y: 1460 },
        { x: 830, y: 1120 },
        { x: 700, y: 780 },
        { x: 1000, y: 700 },
      ],

      //14
      [
        { x: 2365, y: 782 },
        { x: 2244, y: 969 },
        { x: 2217, y: 1226 },
        { x: 2154, y: 1450 },
        { x: 1969, y: 1598 },
        { x: 1752, y: 1598 },
        { x: 1597, y: 1471 },
        { x: 1478, y: 1256 },
        { x: 1249, y: 1256 },
        { x: 1135, y: 1471 },
        { x: 982, y: 1598 },
        { x: 763, y: 1589 },
        { x: 573, y: 1450 },
        { x: 509, y: 1226 },
        { x: 488, y: 969 },
        { x: 373, y: 782 },
        // { x:},
      ],

      //15
      [
        { x: 2185, y: 300 },
        { x: 2140, y: 565 },
        { x: 2090, y: 820 },
        { x: 2025, y: 1065 },
        { x: 1785, y: 1050 },
        { x: 1690, y: 1270 },
        { x: 1635, y: 1520 },
        { x: 1510, y: 1740 },
        { x: 1290, y: 1710 },
        { x: 1085, y: 1830 },
        { x: 960, y: 1605 },
        { x: 880, y: 1395 },
        { x: 820, y: 1130 },
        { x: 780, y: 870 },
        { x: 700, y: 650 },
        { x: 550, y: 440 },
      ],

      //16
      [
        { x: 525, y: 959 },
        { x: 647, y: 621 },
        { x: 939, y: 477 },
        { x: 1255, y: 621 },
        { x: 1365, y: 959 },
        { x: 1497, y: 621 },
        { x: 1787, y: 477 },
        { x: 2085, y: 621 },
        { x: 2211, y: 959 },
        { x: 2085, y: 1299 },
        { x: 1787, y: 1425 },
        { x: 1497, y: 1299 },
        { x: 1365, y: 959 },
        { x: 1255, y: 1299 },
        { x: 939, y: 1425 },
        { x: 647, y: 1299 },
        { x: 525, y: 959 },
      ],
      [
        { x: 725, y: 959 },
        { x: 547, y: 621 },
        { x: 939, y: 277 },
        { x: 1255, y: 421 },
        { x: 1365, y: 659 },
        { x: 1497, y: 421 },
        { x: 1787, y: 277 },
        { x: 2185, y: 521 },
        { x: 2011, y: 959 },
        { x: 2185, y: 1299 },
        { x: 1787, y: 1625 },
        { x: 1497, y: 1399 },
        { x: 1365, y: 1159 },
        { x: 1255, y: 1399 },
        { x: 939, y: 1625 },
        { x: 547, y: 1299 },
        { x: 725, y: 959 },
      ],
      [
        { x: 2450, y: 1800 },
        { x: 2400, y: 2000 },
        { x: 2245, y: 1950 },
        { x: 2120, y: 2150 },
        { x: 1995, y: 2000 },
        { x: 1870, y: 2300 },
        { x: 1745, y: 2100 },
        { x: 1620, y: 2300 },
        { x: 1495, y: 2250 },

        { x: 1370, y: 2400 },

        { x: 1245, y: 2250 },
        { x: 1120, y: 2300 },
        { x: 995, y: 2100 },
        { x: 870, y: 2300 },
        { x: 745, y: 2000 },
        { x: 620, y: 2150 },
        { x: 495, y: 1950 },
        { x: 340, y: 2000 },
        { x: 340, y: 1800 },
      ],

    ];

    pattern.forEach((singleTrack) => {
      let currentTrack = singleTrack;
      let minX = currentTrack[0].x;
      let maxX = currentTrack[0].x;
      let minY = currentTrack[0].y;
      let maxY = currentTrack[0].y;

      currentTrack.forEach((element) => {
        if (minX > element.x) {
          minX = element.x;
        }
        if (maxX < element.x) {
          maxX = element.x;
        }
        if (minY > element.y) {
          minY = element.y;
        }
        if (maxY < element.y) {
          maxY = element.y;
        }
      });

      if (maxY - minY < 10) {
        maxY += 10;
        minY -= 350;
      }

      currentTrack.forEach((element) => {
        element.x = element.x - (maxX + minX) / 2;
        element.y = element.y - (maxY + minY) / 2;
        element.x = element.x / 10;
        element.y = element.y / 10;
      });
    });

    return pattern;
  }
}
