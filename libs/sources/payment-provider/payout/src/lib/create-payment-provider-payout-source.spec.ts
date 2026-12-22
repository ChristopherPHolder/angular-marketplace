import { mergeConfiguration } from '@marketplace/core/configuration/util';
import { createPaymentProviderConnection } from '@marketplace/sources/payment-provider/connection';
import { fixedClock } from '@marketplace/toolkit/testing';
import { createPaymentProviderPayoutSource } from './create-payment-provider-payout-source';
import { fromPayout, toPayout } from './to-payout';

const theirs = {
  id: '7',
  status: 'on_hold',
  reference: 'U-2201',
  destination: 'demo:7',
  destination_name: 'A name',
  amount_gross: { value: 12950, currency: 'eur' },
  application_fee: { value: 12950, currency: 'eur' },
  amount_net: { value: 12950, currency: 'eur' },
  charges_count: 2,
  bank_account: 'Account ending in 204',
  method: 'instant',
  period_start: 1773014400,
  period_end: 1773014400,
  created: 1773014400,
  arrival_date: 1773014400,
} as const;
const ours = {
  id: 'payment-provider:7',
  status: 'held',
  reference: 'U-2201',
  sellerId: 'demo:7',
  sellerName: 'A name',
  gross: { amount: 129.5, currency: 'EUR' },
  fees: { amount: 129.5, currency: 'EUR' },
  amount: { amount: 129.5, currency: 'EUR' },
  orders: 2,
  accountText: 'Account ending in 204',
  speed: 'instant',
  from: '2026-03-09T00:00:00.000Z',
  to: '2026-03-09T00:00:00.000Z',
  createdAt: '2026-03-09T00:00:00.000Z',
  arrivesAt: '2026-03-09T00:00:00.000Z',
} as const;

describe(toPayout, () => {
  it('says in our terms what they say in theirs', () => {
    expect(toPayout(theirs)).toEqual(ours);
  });

  it('copes with a word it never heard', () => {
    expect(toPayout({ ...theirs, status: 'brand-new' }).status).toBe(
      'scheduled',
    );
  });
});

describe(fromPayout, () => {
  it('leaves out what they decide themselves', () => {
    expect(fromPayout(ours)).toEqual({
      status: 'on_hold',
      destination: 'demo:7',
      amount_gross: { value: 12950, currency: 'eur' },
      bank_account: 'Account ending in 204',
      method: 'instant',
      period_start: 1773014400,
      period_end: 1773014400,
      arrival_date: 1773014400,
    });
  });
});

describe(createPaymentProviderPayoutSource, () => {
  it('has what is there, under ids that name the source', async () => {
    const { items, total } = await setup().list({ pageSize: 100 });

    expect(total).toBeGreaterThan(4);
    expect(
      items.filter(({ id }) => !id.startsWith('payment-provider:')),
    ).toEqual([]);
  });

  it('finds them in the order asked for, and leaves out what is missing', async () => {
    const source = setup();
    const {
      items: [first, second],
    } = await source.list();

    const found = await source.find([
      second.id,
      'payment-provider:nothing',
      first.id,
    ]);

    expect(found).toEqual([second, first]);
  });

  it('makes one that can be found afterwards', async () => {
    const source = setup();

    const made = await source.create({
      status: 'held',
      sellerId: 'demo:7',
      gross: { amount: 129.5, currency: 'EUR' },
      accountText: 'Account ending in 204',
      speed: 'instant',
      from: '2026-03-09T00:00:00.000Z',
      to: '2026-03-09T00:00:00.000Z',
      arrivesAt: '2026-03-09T00:00:00.000Z',
    });

    expect(made.id).toMatch(/^payment-provider:/);
    expect(await source.find([made.id])).toEqual([made]);
  });

  it('dates a new one today, however long the server runs already', async () => {
    const clock = fixedClock();
    const source = setup(clock.now);
    clock.advance({ days: 3 });

    const { createdAt } = await source.create({
      status: 'held',
      sellerId: 'demo:7',
      gross: { amount: 129.5, currency: 'EUR' },
      accountText: 'Account ending in 204',
      speed: 'instant',
      from: '2026-03-09T00:00:00.000Z',
      to: '2026-03-09T00:00:00.000Z',
      arrivesAt: '2026-03-09T00:00:00.000Z',
    });

    expect(createdAt).toBe('2026-03-12T12:00:00.000Z');
  });

  it('says what it can’t do, and refuses it', async () => {
    const source = setup();

    expect(source.cannot).toEqual(['change', 'remove']);
    await expect(source.change('payment-provider:1', {})).rejects.toMatchObject(
      { status: 405 },
    );
  });
});

function setup(now = fixedClock().now) {
  const harbour = mergeConfiguration({
    market: 'harbour',
    catalog: {
      bicycle: {
        label: 'Bicycle',
        attributes: [
          { name: 'gears', label: 'Gears', type: 'number', required: true },
        ],
      },
    },
  });
  return createPaymentProviderPayoutSource(
    harbour,
    createPaymentProviderConnection({ now }),
  );
}
