import { readRateCard } from './read-rate-card';
import { rateCardWords, selectRateCards } from './select-rate-cards';
import type { RateCard } from './rate-card';

const rateCard: RateCard = {
  id: 'demo:1',
  status: 'draft',
  name: 'Small parcels',
  carrierId: 'demo:1',
  carrierName: 'Somebody',
  service: 'Standard',
  zone: 'local',
  base: { amount: 3, currency: 'EUR' },
  perKilo: { amount: 0, currency: 'EUR' },
  leadDays: 1,
  validFrom: '2026-03-09T12:00:00Z',
};

describe(readRateCard, () => {
  it('reads what we send, and nothing else', () => {
    expect(readRateCard({ ...rateCard, surprise: true })).toEqual(rateCard);
  });

  it('refuses it without name', () => {
    expect(readRateCard({ ...rateCard, name: undefined })).toBeUndefined();
    expect(readRateCard({ ...rateCard, status: 'made-up' })).toBeUndefined();
    expect(readRateCard('a text')).toBeUndefined();
  });
});

describe(selectRateCards, () => {
  it('finds by words and exact values, in pages', () => {
    const others = [2, 3, 4].map((id) => ({ ...rateCard, id: `demo:${id}` }));
    const all = [rateCard, ...others];

    expect(rateCardWords(rateCard)).toContain('Small parcels');
    expect(
      selectRateCards(all, { text: 'small', sort: '-id', pageSize: 3 }),
    ).toMatchObject({
      items: [{ id: 'demo:4' }, { id: 'demo:3' }, { id: 'demo:2' }],
      total: 4,
    });
    expect(selectRateCards(all, { filters: { id: 'demo:3' } }).items).toEqual([
      others[1],
    ]);
    expect(selectRateCards(all, { text: 'zebra crossing' }).total).toBe(0);
  });
});
