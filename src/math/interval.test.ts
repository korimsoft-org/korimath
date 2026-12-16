import {describe, expect, it} from '@jest/globals';
import {BoundType, type Interval, anInterval, isInInterval} from './interval.ts';

const closed: Interval = {lower: 0, upper: 5};

const upperOpen: Interval = {lower: 0, upper: 5, upperBoundType: BoundType.Exclusive};

const lowerOpen: Interval = {lower: 0, upper: 5, lowerBoundType: BoundType.Exclusive};

describe('isInInterval', () => {
  it.each([
    {value: 2.5, interval: closed, name: '[0, 5]', expected: true},
    {value: 0, interval: closed, name: '[0, 5]', expected: true},
    {value: 5, interval: closed, name: '[0, 5]', expected: true},
    {value: -0.1, interval: closed, name: '[0, 5]', expected: false},
    {value: 5.1, interval: closed, name: '[0, 5]', expected: false},
    {value: 5, interval: upperOpen, name: '[0, 5)', expected: false},
    {value: 4.9, interval: upperOpen, name: '[0, 5)', expected: true},
    {value: 0, interval: lowerOpen, name: '(0, 5]', expected: false},
    {value: 5, interval: lowerOpen, name: '(0, 5]', expected: true},
  ])(
    'says $expected for $value in $name',
    ({
      value,
      interval,
      expected,
    }: {
      value: number;
      interval: Interval;
      name: string;
      expected: boolean;
    }) => {
      expect(isInInterval(value, interval)).toBe(expected);
    },
  );

  it('takes bounds left out as inclusive: [0, 5] written with both bounds named holds 0 and 5 as the short form does', () => {
    const named: Interval = {
      lower: 0,
      upper: 5,
      lowerBoundType: BoundType.Inclusive,
      upperBoundType: BoundType.Inclusive,
    };

    expect([isInInterval(0, named), isInInterval(5, named)]).toStrictEqual([
      true,
      true,
    ]);
  });

  it('holds nothing in an interval whose both bounds are the same and one is exclusive: [3, 3)', () => {
    expect(
      isInInterval(3, {lower: 3, upper: 3, upperBoundType: BoundType.Exclusive}),
    ).toBe(false);
  });
});

describe('anInterval', () => {
  it('makes [0, 5] from its bounds alone, both bounds inclusive', () => {
    expect(anInterval(0, 5)).toStrictEqual({
      lower: 0,
      upper: 5,
      lowerBoundType: BoundType.Inclusive,
      upperBoundType: BoundType.Inclusive,
    });
  });

  it('makes [0, 5) with an exclusive upper bound', () => {
    expect(anInterval(0, 5, BoundType.Inclusive, BoundType.Exclusive)).toStrictEqual({
      lower: 0,
      upper: 5,
      lowerBoundType: BoundType.Inclusive,
      upperBoundType: BoundType.Exclusive,
    });
  });

  it('makes (0, 5] with only the lower bound type given', () => {
    expect(anInterval(0, 5, BoundType.Exclusive)).toStrictEqual({
      lower: 0,
      upper: 5,
      lowerBoundType: BoundType.Exclusive,
      upperBoundType: BoundType.Inclusive,
    });
  });
});
