import { endsOf, rangeOf } from './list-filter';

describe('ranges', () => {
  it.each([
    ['100', '500', '100..500'],
    ['100', '', '100..'],
    ['', '500', '..500'],
    ['', '', ''],
  ])('writes and reads from “%s” to “%s”', (from, to, range) => {
    expect(rangeOf(from, to)).toBe(range);
    expect(endsOf(range)).toEqual([from, to]);
  });
});
