export const Bound = {
  Inclusive: 'inclusive',
  Exclusive: 'exclusive',
} as const;

export type Bound = (typeof Bound)[keyof typeof Bound];

export type Interval = {
  lower: number;
  upper: number;
  lowerBound?: Bound;
  upperBound?: Bound;
};

function isAboveLower(value: number, interval: Interval): boolean {
  return interval.lowerBound === Bound.Exclusive
    ? value > interval.lower
    : value >= interval.lower;
}

function isBelowUpper(value: number, interval: Interval): boolean {
  return interval.upperBound === Bound.Exclusive
    ? value < interval.upper
    : value <= interval.upper;
}

export function isInInterval(value: number, interval: Interval): boolean {
  return isAboveLower(value, interval) && isBelowUpper(value, interval);
}
