import { PriceZone } from '@marketplace/entities/venue-event/model';
import {
  EMPTY_HALL,
  capacityOf,
  groupFinder,
  placesOf,
} from '@marketplace/toolkit/hall-plan';
import { zoneNumbers } from '@marketplace/venues/events/util';
import { PLAN_TEMPLATES } from '@marketplace/venues/halls/util';
import { newZone, scalePrices, zonesByDistance } from './new-zones';

const EUROS = { amount: 20, currency: 'EUR' };

describe(newZone, () => {
  it('has an id and a color nobody has', () => {
    const first = newZone([], 'Front', EUROS);
    const second = newZone([first], 'Back', EUROS);

    expect([second.id, second.color]).toEqual(['zone-2', '2']);
    expect(newZone([second], 'Middle', EUROS)).toMatchObject({
      id: 'zone-3',
      color: '1',
    });
  });
});

describe(zonesByDistance, () => {
  it.each(['theatre', 'club', 'banquet', 'conference'])(
    'gives every place in a %s a price',
    (template) => {
      const plan = planOf(template);

      const zones = zonesByDistance(plan, ['Front', 'Back'], EUROS);

      const numbers = zoneNumbers(plan, { zones });
      expect(numbers.reduce((sum, { places }) => sum + places, 0)).toBe(
        capacityOf(plan),
      );
    },
  );

  it('costs more closer to the stage, in about equal shares', () => {
    const plan = planOf('conference');

    const zones = zonesByDistance(plan, ['Front', 'Middle', 'Back'], EUROS);

    expect(zones.map(({ price }) => price.amount)).toEqual([34, 27, 20]);
    const places = zoneNumbers(plan, { zones }).map((one) => one.places);
    const row = 24;
    expect(Math.max(...places) - Math.min(...places)).toBeLessThan(2 * row);
  });

  it('never splits a row', () => {
    const plan = planOf('conference');
    const zoneOf = groupFinder(
      zonesByDistance(plan, ['Front', 'Middle', 'Back'], EUROS),
    );
    const zonesInRow = new Map<string, Set<string | undefined>>();
    for (const { id, partId, row } of placesOf(plan)) {
      const key = `${partId}/${row}`;
      zonesInRow.set(
        key,
        (zonesInRow.get(key) ?? new Set()).add(zoneOf(id)?.id),
      );
    }

    expect([...zonesInRow.values()].every(({ size }) => size === 1)).toBe(true);
  });

  const planOf = (id: string) =>
    PLAN_TEMPLATES.find((one) => one.id === id)?.plan ?? EMPTY_HALL;
});

describe(scalePrices, () => {
  it('changes all prices, in whole numbers', () => {
    const zone: PriceZone = {
      ...newZone([], 'Front', { amount: 33, currency: 'EUR' }),
      reduced: { amount: 15, currency: 'EUR' },
    };

    const [raised] = scalePrices([zone], 10);

    expect([raised.price.amount, raised.reduced?.amount]).toEqual([36, 17]);
    expect(scalePrices([zone], -100)[0].price.amount).toBe(0);
  });
});
