import { Chance } from './chance';
import { aroundToday, shownValue } from './shown-attributes';

const today = new Date('2026-03-19T18:00:00Z');
const price = { amount: 1_000, currency: 'EUR' };

describe(shownValue, () => {
  it('asks about as much as others do', () => {
    const attribute = {
      name: 'market-price',
      label: 'Market price',
      type: 'number',
      example: 480,
    };

    const prices = drawMany(attribute).filter((one) => typeof one === 'number');

    expect(prices.length).toBeGreaterThan(40);
    expect(Math.min(...prices)).toBeGreaterThanOrEqual(850);
    expect(Math.max(...prices)).toBeLessThanOrEqual(1_200);
  });

  it('takes any of the levels, and sometimes says nothing', () => {
    const attribute = {
      name: 'condition',
      label: 'Condition',
      type: 'text',
      options: ['New', 'Good'],
      example: 'Good',
    };

    expect(new Set(drawMany(attribute))).toEqual(
      new Set(['New', 'Good', undefined]),
    );
  });

  function drawMany(attribute: Parameters<typeof shownValue>[0]) {
    return Array.from({ length: 100 }, (_, index) =>
      shownValue(attribute, { price, today }, new Chance(`shown ${index}`)),
    );
  }
});

describe(aroundToday, () => {
  it('moves days along, and leaves everything else alone', () => {
    const times = [
      '2026-03-08 | 10:00 | 5 places',
      '2026-03-30 | 16:30 | 1 place',
      'By appointment',
    ];

    expect(aroundToday(times, today)).toEqual([
      '2026-03-18 | 10:00 | 5 places',
      '2026-04-09 | 16:30 | 1 place',
      'By appointment',
    ]);
    expect(aroundToday(12, today)).toBe(12);
  });
});
