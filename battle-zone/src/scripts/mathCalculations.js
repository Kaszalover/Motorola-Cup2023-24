import { Matrix4 } from "@jingwood/graphics-math";
import { Vec3 } from "@jingwood/graphics-math";
import { matrix } from "mathjs";
export function initProjectionMatrix(angleOfView, near, far, matrix) {
  let scale = 1 / Math.tan((angleOfView * 0.5 * Math.PI) / 180);

  matrix.a1 = scale;
  matrix.b2 = scale;
  matrix.c3 = -far / (far - near);
  matrix.c4 = (-far * near) / (far - near);
  matrix.d3 = -1;
  matrix.d4 = 0;
}

export function multPointMatrix(position, matrix) {
  let result = new Vec3();

  result.x =
    position.x * matrix.a1 +
    position.y * matrix.b1 +
    position.z * matrix.c1 +
    /* in.z = 1 */ matrix.d1;
  result.y =
    position.x * matrix.a2 +
    position.y * matrix.b2 +
    position.z * matrix.c2 +
    /* in.z = 1 */ matrix.d2;
  result.z =
    position.x * matrix.a3 +
    position.y * matrix.b3 +
    position.z * matrix.c3 +
    /* in.z = 1 */ matrix.d3;
  let w =
    position.x * matrix.a4 +
    position.y * matrix.b4 +
    position.z * matrix.c4 +
    /* in.z = 1 */ matrix.d4;

  // normalize if w is different than 1 (convert from homogeneous to Cartesian coordinates)
  if (w != 1) {
    result.x /= w;
    result.y /= w;
    result.z /= w;
  }
  return result;
}
