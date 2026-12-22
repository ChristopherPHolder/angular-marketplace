import { mergeConfiguration } from '@marketplace/core/configuration/util';
import { createFinanceProviderConnection } from '@marketplace/sources/finance-provider/connection';
import { fixedClock } from '@marketplace/toolkit/testing';
import { createFinanceProviderPayoutSource } from './create-finance-provider-payout-source';
import { toPayout } from './to-payout';

const theirs = {
  id: '7',
  status: 'IN_REVIEW',
  reference: 'U-2201',
  merchantRef: 'demo:7',
  merchantName: 'A name',
  requested: { amount: '129.50', currency: 'EUR' },
  discount: { amount: '129.50', currency: 'EUR' },
  disbursed: { amount: '129.50', currency: 'EUR' },
  receivables: 2,
  account: 'Account ending in 204',
  schedule: 'INSTANT',
  periodStart: '2026-03-09',
  periodEnd: '2026-03-09',
  createdOn: '2026-03-09',
  valueDate: '2026-03-09',
} as const;
const ours = {
  id: 'finance-provider:7',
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

describe(createFinanceProviderPayoutSource, () => {
  it('has what is there, under ids that name the source', async () => {
    const { items, total } = await setup().list({ pageSize: 100 });

    expect(total).toBeGreaterThan(4);
    expect(
      items.filter(({ id }) => !id.startsWith('finance-provider:')),
    ).toEqual([]);
  });

  it('finds them in the order asked for, and leaves out what is missing', async () => {
    const source = setup();
    const {
      items: [first, second],
    } = await source.list();

    const found = await source.find([
      second.id,
      'finance-provider:nothing',
      first.id,
    ]);

    expect(found).toEqual([second, first]);
  });

  it('says what it can’t do, and refuses it', async () => {
    const source = setup();

    expect(source.cannot).toEqual(['create', 'change', 'remove']);
    await expect(
      source.create({
        status: 'held',
        sellerId: 'demo:7',
        gross: { amount: 129.5, currency: 'EUR' },
        accountText: 'Account ending in 204',
        speed: 'instant',
        from: '2026-03-09T00:00:00.000Z',
        to: '2026-03-09T00:00:00.000Z',
        arrivesAt: '2026-03-09T00:00:00.000Z',
      }),
    ).rejects.toMatchObject({ status: 405 });
  });
});

function setup() {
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
  return createFinanceProviderPayoutSource(
    harbour,
    createFinanceProviderConnection({ now: fixedClock().now }),
  );
}
