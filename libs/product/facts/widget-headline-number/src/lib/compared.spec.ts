import { compare } from './compared';

describe(compare, () => {
  it.each([
    [120, 100, 'more', { percent: 20, direction: 'more', isGood: true }],
    [120, 100, 'less', { percent: 20, direction: 'more', isGood: false }],
    [4.5, 6, 'less', { percent: 25, direction: 'less', isGood: true }],
    [50, 100, 'neither', { percent: 50, direction: 'less', isGood: undefined }],
    [101, 100, 'more', { percent: 1, direction: 'same', isGood: undefined }],
  ] as const)('compares %d to %d', (value, usual, better, compared) => {
    expect(compare(value, usual, better)).toEqual(compared);
  });

  it('has nothing to compare without what is usual', () => {
    expect(compare(120, 0, 'more')).toBeUndefined();
  });
});
