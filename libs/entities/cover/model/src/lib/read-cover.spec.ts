import { readCover } from './read-cover';
import { coverWords, selectCovers } from './select-covers';
import type { Cover } from './cover';

const cover: Cover = {
  id: 'demo:1',
  status: 'quoted',
  product: 'Parcel cover',
  userId: 'demo:1',
  userName: 'Somebody',
  premium: { amount: 2, currency: 'EUR' },
  insured: { amount: 500, currency: 'EUR' },
  excess: { amount: 0, currency: 'EUR' },
  startsAt: '2026-03-09T12:00:00Z',
  endsAt: '2026-03-09T12:00:00Z',
};

describe(readCover, () => {
  it('reads what we send, and nothing else', () => {
    expect(readCover({ ...cover, surprise: true })).toEqual(cover);
  });

  it('refuses it without product', () => {
    expect(readCover({ ...cover, product: undefined })).toBeUndefined();
    expect(readCover({ ...cover, status: 'made-up' })).toBeUndefined();
    expect(readCover('a text')).toBeUndefined();
  });
});

describe(selectCovers, () => {
  it('finds by words and exact values, in pages', () => {
    const others = [2, 3, 4].map((id) => ({ ...cover, id: `demo:${id}` }));
    const all = [cover, ...others];

    expect(coverWords(cover)).toContain('Parcel cover');
    expect(
      selectCovers(all, { text: 'parcel', sort: '-id', pageSize: 3 }),
    ).toMatchObject({
      items: [{ id: 'demo:4' }, { id: 'demo:3' }, { id: 'demo:2' }],
      total: 4,
    });
    expect(selectCovers(all, { filters: { id: 'demo:3' } }).items).toEqual([
      others[1],
    ]);
    expect(selectCovers(all, { text: 'zebra crossing' }).total).toBe(0);
  });
});
