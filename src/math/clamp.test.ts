import {describe, expect, it} from '@jest/globals';
import {clamp} from './clamp.ts';
import {BoundType, type Interval} from './interval.ts';

describe('clamp', () => {
  it('keeps a value between -1 and 1 and cuts a louder one to -1 or 1', () => {
    expect([
      clamp(-3, -1, 1),
      clamp(-0.5, -1, 1),
      clamp(0.5, -1, 1),
      clamp(3, -1, 1),
    ]).toStrictEqual([-1, -0.5, 0.5, 1]);
  });

  it('limits a value to any range: 440 Hz between 20 Hz and 300 Hz is 300 Hz', () => {
    expect(clamp(440, 20, 300)).toBe(300);
  });

  it('raises a value below the range to its lower end', () => {
    expect(clamp(5, 20, 300)).toBe(20);
  });

  it.each<{name: string; interval: Interval}>([
    {name: '[20, 300]', interval: {lower: 20, upper: 300}},
    {
      name: '(20, 300)',
      interval: {
        lower: 20,
        upper: 300,
        lowerBoundType: BoundType.Exclusive,
        upperBoundType: BoundType.Exclusive,
      },
    },
  ])(
    'limits a value to the interval $name, its ends included',
    ({interval}: {interval: Interval}) => {
      expect([
        clamp(5, interval),
        clamp(20, interval),
        clamp(150, interval),
        clamp(300, interval),
        clamp(440, interval),
      ]).toStrictEqual([20, 20, 150, 300, 300]);
    },
  );
});
