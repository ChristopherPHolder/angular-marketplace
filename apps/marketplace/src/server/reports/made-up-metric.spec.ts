// @vitest-environment node
import { onDay, partOf, together } from './made-up-metric';

const DAYS = Array.from({ length: 28 }, (_, index) =>
  new Date(Date.UTC(2026, 1, index + 1)).toISOString().slice(0, 10),
);
const inFebruary = (metric: string) =>
  together(
    metric,
    DAYS.map((day) => onDay(metric, 'sneakers', day)),
  );

describe('made up metrics', () => {
  it('keeps a rating among the stars, however many days it covers', () => {
    expect(inFebruary('rating')).toBeGreaterThan(3.9);
    expect(inFebruary('rating')).toBeLessThan(5);
  });

  it('adds up what can be counted', () => {
    expect(together('orders', [3, 4])).toBe(7);
  });

  it('has more people who look than people who buy', () => {
    const steps = ['impressions', 'views', 'bag-adds', 'orders'].map(
      inFebruary,
    );

    expect(steps).toEqual(steps.toSorted((a, b) => b - a));
  });

  it('gives every part of an average an average of its own', () => {
    expect(partOf('rating', 4.4, 0.45)).toBeGreaterThan(4);
    expect(partOf('orders', 200, 0.45)).toBe(90);
  });
});
