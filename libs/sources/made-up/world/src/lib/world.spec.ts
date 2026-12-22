import { mergeConfiguration } from '@marketplace/core/configuration/util';
import { fixedClock } from '@marketplace/toolkit/testing';
import { goodsOf } from './goods';
import { makeWorld } from './world';

const homes = mergeConfiguration({
  market: 'homes',
  currency: 'CHF',
  modules: ['purchase/offers'],
  catalog: {
    apartment: {
      label: 'Apartment',
      attributes: [
        { name: 'rooms', label: 'Rooms', type: 'number', required: true },
        {
          name: 'floor-area',
          label: 'Floor area',
          type: 'measurement',
          unit: 'm²',
          required: true,
        },
        {
          name: 'heating',
          label: 'Heating',
          type: 'single-choice',
          options: ['Gas', 'Heat pump', 'Wood'],
          required: true,
        },
      ],
    },
  },
});

describe(makeWorld, () => {
  it('gives the same market the same world every time', () => {
    const { now } = fixedClock();

    expect(makeWorld(homes, now()).listings).toEqual(
      makeWorld(homes, now()).listings,
    );
  });

  it('fills in what the catalog asks about, with values it allows', () => {
    const { listings } = makeWorld(homes, fixedClock().now());

    const heating = new Set(
      listings.map(({ attributes }) => attributes['heating']),
    );
    expect(heating).toEqual(new Set(['Gas', 'Heat pump', 'Wood']));
    expect(listings[0].attributes).toMatchObject({
      rooms: expect.any(Number),
      'floor-area': { value: expect.any(Number), unit: 'm²' },
    });
  });

  it('asks a price that fits, in the money of the market', () => {
    const prices = makeWorld(homes, fixedClock().now()).listings.map(
      ({ price }) => price,
    );

    expect(Math.min(...prices.map(({ amount }) => amount))).toBeGreaterThan(
      100_000,
    );
    expect(new Set(prices.map(({ currency }) => currency))).toEqual(
      new Set(['CHF']),
    );
  });

  it('only sells in ways that are switched on', () => {
    const { listings } = makeWorld(homes, fixedClock().now());

    expect(new Set(listings.map(({ saleMode }) => saleMode))).toEqual(
      new Set(['offers', 'contact']),
    );
  });

  it('keeps most listings on sale, and not all', () => {
    const { listings } = makeWorld(homes, fixedClock().now());

    const live = listings.filter(({ status }) => status === 'live').length;
    expect(live).toBeGreaterThan(listings.length / 2);
    expect(live).toBeLessThan(listings.length);
  });

  it('lets nobody buy from themselves', () => {
    const { orders, sellers } = makeWorld(homes, fixedClock().now());

    const own = orders.filter(({ buyerId, sellerId }) =>
      sellers.some(({ id, userId }) => id === sellerId && userId === buyerId),
    );
    expect(own).toEqual([]);
  });
});

describe(goodsOf, () => {
  it.each([
    ['home-rental', 'Flat to rent', 'house', 'month'],
    ['sneaker', 'Sneaker', 'shoe', 'once'],
    ['job', 'Job', 'person', 'month'],
    ['whatsit', 'Whatsit', 'box', 'once'],
  ])('knows what a %s is', (type, label, motif, per) => {
    expect(goodsOf(type, label)).toMatchObject({ motif, per });
  });
});
