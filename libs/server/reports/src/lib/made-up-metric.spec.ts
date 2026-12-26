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
  it('keeps an average what it is, however many days it covers', () => {
    expect(inFebruary('price-index')).toBeGreaterThan(88);
    expect(inFebruary('price-index')).toBeLessThan(112);
  });

  it('adds up what can be counted', () => {
    expect(together('views', [3, 4])).toBe(7);
  });

  it('has more people who look than people who take something along', () => {
    const steps = ['impressions', 'views', 'visitors', 'bag-adds'].map(
      inFebruary,
    );

    expect(steps).toEqual(steps.toSorted((a, b) => b - a));
  });

  it('gives every part of an average an average of its own', () => {
    expect(partOf('position', 4.4, 0.45)).toBeGreaterThan(4);
    expect(partOf('views', 200, 0.45)).toBe(90);
  });
});
