import type {Point} from './point.ts';
import {aVector, offset, scale} from './vector.ts';

export function getPointBetween(
  start: Point,
  end: Point,
  share: number,
): Point {
  return offset(start, scale(aVector(start, end), share));
}
