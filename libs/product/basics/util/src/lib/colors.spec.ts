import { colorBetween } from './colors';

describe(colorBetween, () => {
  it.each([
    [0, 'color-mix(in oklab, var(--color-danger), var(--color-warning) 0%)'],
    [
      0.25,
      'color-mix(in oklab, var(--color-danger), var(--color-warning) 50%)',
    ],
    [0.5, 'color-mix(in oklab, var(--color-warning), var(--color-success) 0%)'],
    [7, 'color-mix(in oklab, var(--color-warning), var(--color-success) 100%)'],
  ])('mixes the color for %d', (share, color) => {
    expect(colorBetween(share)).toBe(color);
  });
});
