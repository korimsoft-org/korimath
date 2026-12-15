import {describe, expect, it} from '@jest/globals';
import {roundTo} from './round.ts';

describe('roundTo', () => {
  it.each([
    {value: 12.3456, decimals: 2, rounded: 12.35},
    {value: 1 / 3, decimals: 2, rounded: 0.33},
    {value: 66.666, decimals: 1, rounded: 66.7},
    {value: 12.5, decimals: 0, rounded: 13},
    {value: 1234, decimals: -2, rounded: 1200},
  ])(
    'rounds $value to $decimals decimals: $rounded',
    ({value, decimals, rounded}: {value: number; decimals: number; rounded: number}) => {
      expect(roundTo(value, decimals)).toBe(rounded);
    },
  );

  it('rounds a half up, towards the larger number, as Math.round does: -1.25 to 1 decimal is -1.2', () => {
    expect(roundTo(-1.25, 1)).toBe(-1.2);
  });
});
