export type Point = {
  x: number;
  y: number;
};

export function aPoint(x: number, y: number): Point {
  return {x, y};
}
