import { findContrastProblems } from './contrast-problems';

describe(findContrastProblems, () => {
  it('accepts what a market starts with', () => {
    expect(findContrastProblems({})).toEqual([]);
  });

  it('finds text that is too light', () => {
    expect(findContrastProblems({ 'color-text-muted': '#b0b0b0' })).toEqual([
      {
        color: 'color-text-muted',
        on: 'color-background',
        contrast: expect.closeTo(2.17, 1),
        needed: 4.5,
      },
      expect.objectContaining({ on: 'color-surface' }),
    ]);
  });

  it('checks a chosen color against the ones that were left alone', () => {
    expect(
      findContrastProblems({ 'color-background': '#111111' }),
    ).toContainEqual(
      expect.objectContaining({ color: 'color-text', on: 'color-background' }),
    );
  });
});
