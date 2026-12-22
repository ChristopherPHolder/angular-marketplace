import { readOffer } from './read-offer';
import { offerWords, selectOffers } from './select-offers';
import type { Offer } from './offer';

const offer: Offer = {
  id: 'demo:1',
  status: 'open',
  listingId: 'demo:1',
  listingName: 'Somebody',
  buyerId: 'demo:1',
  buyerName: 'Somebody',
  sellerId: 'demo:1',
  sellerName: 'Somebody',
  amount: { amount: 15, currency: 'EUR' },
  askingPrice: { amount: 20, currency: 'EUR' },
  madeAt: '2026-03-09T12:00:00Z',
  expiresAt: '2026-03-09T12:00:00Z',
};

describe(readOffer, () => {
  it('reads what we send, and nothing else', () => {
    expect(readOffer({ ...offer, surprise: true })).toEqual(offer);
  });

  it('refuses it without listingId', () => {
    expect(readOffer({ ...offer, listingId: undefined })).toBeUndefined();
    expect(readOffer({ ...offer, status: 'made-up' })).toBeUndefined();
    expect(readOffer('a text')).toBeUndefined();
  });

  it('leaves out an optional part it does not understand', () => {
    expect(readOffer({ ...offer, counterAmount: Symbol() })).toEqual(offer);
  });
});

describe(selectOffers, () => {
  it('finds by words and exact values, in pages', () => {
    const others = [2, 3, 4].map((id) => ({ ...offer, id: `demo:${id}` }));
    const all = [offer, ...others];

    expect(offerWords(offer)).toContain('Somebody');
    expect(
      selectOffers(all, { text: 'somebody', sort: '-id', pageSize: 3 }),
    ).toMatchObject({
      items: [{ id: 'demo:4' }, { id: 'demo:3' }, { id: 'demo:2' }],
      total: 4,
    });
    expect(selectOffers(all, { filters: { id: 'demo:3' } }).items).toEqual([
      others[1],
    ]);
    expect(selectOffers(all, { text: 'zebra crossing' }).total).toBe(0);
  });
});
