import type {Interval} from './interval.ts';

type ClampLimits = [lower: number, upper: number];
type ClampInterval = [interval: Interval];

export function clamp(
  value: number,
  ...args: ClampLimits | ClampInterval
): number {
  const [lower, upper]: ClampLimits = isLimits(args)
    ? args
    : [args[0].lower, args[0].upper];
  return Math.max(lower, Math.min(upper, value));
}

function isLimits(args: ClampLimits | ClampInterval): args is ClampLimits {
  return typeof args[0] === 'number';
}
