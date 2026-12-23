import { chartColor } from '@marketplace/core/charts/util';
import { PriceZone } from '@marketplace/entities/venue-event/model';
import { EMPTY_HALL, HallPlan, placesOf } from '@marketplace/toolkit/hall-plan';
import { PLAN_TEMPLATES } from '@marketplace/venues/halls/util';
import { placesWithoutPrice, zoneColor, zoneNumbers } from './zone-numbers';

const BANQUET =
  PLAN_TEMPLATES.find(({ id }) => id === 'banquet')?.plan ?? EMPTY_HALL;
const STANDING: HallPlan = {
  ...EMPTY_HALL,
  parts: [
    {
      kind: 'standing',
      id: 'F',
      name: 'Floor',
      at: { x: 0, y: 0 },
      outline: [],
      capacity: 300,
    },
  ],
};

describe(zoneNumbers, () => {
  it('counts places, what is left and what a full house brings', () => {
    const [first, second] = placesOf(BANQUET).filter(({ id }) =>
      id.startsWith('T1/'),
    );

    const [numbers] = zoneNumbers(BANQUET, {
      zones: [createZone({ places: ['T1'], amount: 50 })],
      unavailable: [first.id, second.id],
    });

    expect(numbers.places).toBe(8);
    expect(numbers.left).toBe(6);
    expect(numbers.full).toBe(400);
  });

  it('gives a place to the most exact price', () => {
    const [table, seat] = zoneNumbers(BANQUET, {
      zones: [
        createZone({ id: 'table', places: ['T1'] }),
        createZone({ id: 'seat', places: ['T1/1'] }),
      ],
    });

    expect([table.places, seat.places]).toEqual([7, 1]);
  });

  it('knows how much room is left where people stand', () => {
    const [numbers] = zoneNumbers(STANDING, {
      zones: [createZone({ places: ['F'] })],
      left: [{ partId: 'F', places: 20 }],
    });

    expect(numbers).toMatchObject({ places: 300, left: 20 });
  });
});

describe(placesWithoutPrice, () => {
  it('counts seats and room to stand', () => {
    expect(placesWithoutPrice(STANDING, { zones: [] })).toBe(300);
    expect(
      placesWithoutPrice(STANDING, { zones: [createZone({ places: ['F'] })] }),
    ).toBe(0);
    expect(placesWithoutPrice(BANQUET, { zones: [] })).toBe(
      placesOf(BANQUET).filter(({ mark }) => mark !== 'blocked').length,
    );
  });
});

describe(zoneColor, () => {
  it('takes the colors of the market for numbers', () => {
    expect(zoneColor({ color: '2' })).toBe(chartColor(1));
    expect(zoneColor({ color: 'tomato' })).toBe('tomato');
  });
});

function createZone({
  amount = 40,
  ...changes
}: Partial<PriceZone> & { amount?: number }): PriceZone {
  return {
    id: 'one',
    name: 'One',
    color: '1',
    price: { amount, currency: 'EUR' },
    places: [],
    ...changes,
  };
}
