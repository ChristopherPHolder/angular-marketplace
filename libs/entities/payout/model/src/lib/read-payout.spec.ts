import { readPayout } from './read-payout';
import { payoutWords, selectPayouts } from './select-payouts';
import type { Payout } from './payout';

const payout: Payout = {
  id: 'demo:1',
  status: 'scheduled',
  reference: 'U-2201',
  sellerId: 'demo:1',
  sellerName: 'Somebody',
  gross: { amount: 100, currency: 'EUR' },
  fees: { amount: 4, currency: 'EUR' },
  amount: { amount: 90, currency: 'EUR' },
  orders: 1,
  accountText: 'Account ending in 204',
  speed: 'standard',
  from: '2026-03-09T12:00:00Z',
  to: '2026-03-09T12:00:00Z',
  createdAt: '2026-03-09T12:00:00Z',
};

describe(readPayout, () => {
  it('reads what we send, and nothing else', () => {
    expect(readPayout({ ...payout, surprise: true })).toEqual(payout);
  });

  it('refuses it without reference', () => {
    expect(readPayout({ ...payout, reference: undefined })).toBeUndefined();
    expect(readPayout({ ...payout, status: 'made-up' })).toBeUndefined();
    expect(readPayout('a text')).toBeUndefined();
  });

  it('leaves out an optional part it does not understand', () => {
    expect(readPayout({ ...payout, arrivesAt: Symbol() })).toEqual(payout);
  });
});

describe(selectPayouts, () => {
  it('finds by words and exact values, in pages', () => {
    const others = [2, 3, 4].map((id) => ({ ...payout, id: `demo:${id}` }));
    const all = [payout, ...others];

    expect(payoutWords(payout)).toContain('U-2201');
    expect(
      selectPayouts(all, { text: 'u-2201', sort: '-id', pageSize: 3 }),
    ).toMatchObject({
      items: [{ id: 'demo:4' }, { id: 'demo:3' }, { id: 'demo:2' }],
      total: 4,
    });
    expect(selectPayouts(all, { filters: { id: 'demo:3' } }).items).toEqual([
      others[1],
    ]);
    expect(selectPayouts(all, { text: 'zebra crossing' }).total).toBe(0);
  });
});
