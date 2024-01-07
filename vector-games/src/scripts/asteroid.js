export class Asteroida {
  constructor(size, position, direction, arena) {
    this.scale = size / 4;
    this.startPosition = position;
    this.direction = direction;
    this.arena = arena;
  }

  buildGraphics() {
    // tu przenies tworzenie wektora
  }

  get position() {
    return this.position;
  }

  set position(newPosition) {
    this.position = newPosition;
  }

  move() {
    this.position.x += this.direction.x;
    this.position.y += this.direction.y;

    if (this.position.x < -50) {
      this.position.x = this.arena.width;
    }
    if (this.position.y < -50) {
      this.position.y = this.arena.height;
    }
    if (this.position.x > this.arena.width) {
      this.position.x = -50;
    }
    if (this.position.y > this.arena.height) {
      this.position.y = -50;
    }
  }

  get graphic() {
    return this.graphic;
  }
}
