import { Chance } from './chance';
import { aroundToday, exampleValue, shownValue } from './shown-attributes';

const today = new Date('2026-03-19T18:00:00Z');
const price = { amount: 1_000, currency: 'EUR' };

describe(shownValue, () => {
  it('asks about as much as others do', () => {
    const attribute = { name: 'market-price', example: 480 };

    const prices = drawMany(attribute).filter((one) => typeof one === 'number');

    expect(prices.length).toBeGreaterThan(40);
    expect(Math.min(...prices)).toBeGreaterThanOrEqual(850);
    expect(Math.max(...prices)).toBeLessThanOrEqual(1_200);
  });

  it('takes any of the levels, and sometimes says nothing', () => {
    const attribute = {
      name: 'condition',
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

describe(exampleValue, () => {
  it('takes what belongs together, and starts again after the last one', () => {
    const mileage = { name: 'mileage', example: 84_000, others: [31_500] };

    expect(
      [0, 1, 2].map((which) =>
        exampleValue(mileage, which, { currency: 'CHF', today }),
      ),
    ).toEqual([84_000, 31_500, 84_000]);
  });

  it('writes amounts in the currency of the market', () => {
    const deposit = {
      name: 'deposit',
      example: { amount: 300, currency: 'EUR' },
    };

    expect(exampleValue(deposit, 0, { currency: 'CHF', today })).toEqual({
      amount: 300,
      currency: 'CHF',
    });
  });
});

describe(aroundToday, () => {
  it('draws the pictures an example only names', () => {
    const [picture] = aroundToday(
      ['drawn:boat:200:0 | At the quay'],
      today,
    ) as string[];

    expect(picture).toMatch(/^data:image\/svg\+xml,.+ \| At the quay$/);
    expect(picture.split('|')).toHaveLength(2);
  });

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
