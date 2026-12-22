import { readPromotion } from './read-promotion';
import { promotionWords, selectPromotions } from './select-promotions';
import type { Promotion } from './promotion';

const promotion: Promotion = {
  id: 'demo:1',
  status: 'draft',
  name: 'Welcome present',
  kind: 'percentage',
  used: 0,
  startsAt: '2026-03-09T12:00:00Z',
  endsAt: '2026-03-09T12:00:00Z',
};

describe(readPromotion, () => {
  it('reads what we send, and nothing else', () => {
    expect(readPromotion({ ...promotion, surprise: true })).toEqual(promotion);
  });

  it('refuses it without name', () => {
    expect(readPromotion({ ...promotion, name: undefined })).toBeUndefined();
    expect(readPromotion({ ...promotion, status: 'made-up' })).toBeUndefined();
    expect(readPromotion('a text')).toBeUndefined();
  });

  it('leaves out an optional part it does not understand', () => {
    expect(readPromotion({ ...promotion, code: Symbol() })).toEqual(promotion);
  });
});

describe(selectPromotions, () => {
  it('finds by words and exact values, in pages', () => {
    const others = [2, 3, 4].map((id) => ({ ...promotion, id: `demo:${id}` }));
    const all = [promotion, ...others];

    expect(promotionWords(promotion)).toContain('Welcome present');
    expect(
      selectPromotions(all, { text: 'welcome', sort: '-id', pageSize: 3 }),
    ).toMatchObject({
      items: [{ id: 'demo:4' }, { id: 'demo:3' }, { id: 'demo:2' }],
      total: 4,
    });
    expect(selectPromotions(all, { filters: { id: 'demo:3' } }).items).toEqual([
      others[1],
    ]);
    expect(selectPromotions(all, { text: 'zebra crossing' }).total).toBe(0);
  });
});
