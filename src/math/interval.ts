export const BoundType = {
  Inclusive: 'inclusive',
  Exclusive: 'exclusive',
} as const;

export type BoundType = (typeof BoundType)[keyof typeof BoundType];

export type Interval = {
  lower: number;
  upper: number;
  lowerBoundType?: BoundType;
  upperBoundType?: BoundType;
};

export function anInterval(
  lower: number,
  upper: number,
  lowerBoundType: BoundType = BoundType.Inclusive,
  upperBoundType: BoundType = BoundType.Inclusive,
): Interval {
  return {lower, upper, lowerBoundType, upperBoundType};
}

function isAboveLower(value: number, interval: Interval): boolean {
  return interval.lowerBoundType === BoundType.Exclusive
    ? value > interval.lower
    : value >= interval.lower;
}

function isBelowUpper(value: number, interval: Interval): boolean {
  return interval.upperBoundType === BoundType.Exclusive
    ? value < interval.upper
    : value <= interval.upper;
}

export function isInInterval(value: number, interval: Interval): boolean {
  return isAboveLower(value, interval) && isBelowUpper(value, interval);
}
