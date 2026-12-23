import { readPartner } from './read-partner';
import { partnerWords, selectPartners } from './select-partners';
import type { Partner } from './partner';

const partner: Partner = {
  id: 'demo:1',
  status: 'applied',
  name: 'Lantern Studio',
  kind: 'affiliate',
  level: 'registered',
  userId: 'demo:1',
  userName: 'Somebody',
  email: 'ada@mail.invalid',
  city: 'Eastmere',
  country: 'AT',
  about: 'Eight people who set up shops and stay until it runs.',
  commission: 2,
  orders: 0,
  earned: { amount: 0, currency: 'EUR' },
  paid: { amount: 0, currency: 'EUR' },
  joinedAt: '2026-03-09T12:00:00Z',
};

describe(readPartner, () => {
  it('reads what we send, and nothing else', () => {
    expect(readPartner({ ...partner, surprise: true })).toEqual(partner);
  });

  it('refuses it without name', () => {
    expect(readPartner({ ...partner, name: undefined })).toBeUndefined();
    expect(readPartner({ ...partner, status: 'made-up' })).toBeUndefined();
    expect(readPartner('a text')).toBeUndefined();
  });

  it('leaves out an optional part it does not understand', () => {
    expect(readPartner({ ...partner, logo: Symbol() })).toEqual(partner);
  });
});

describe(selectPartners, () => {
  it('finds by words and exact values, in pages', () => {
    const others = [2, 3, 4].map((id) => ({ ...partner, id: `demo:${id}` }));
    const all = [partner, ...others];

    expect(partnerWords(partner)).toContain('Lantern Studio');
    expect(
      selectPartners(all, { text: 'lantern', sort: '-id', pageSize: 3 }),
    ).toMatchObject({
      items: [{ id: 'demo:4' }, { id: 'demo:3' }, { id: 'demo:2' }],
      total: 4,
    });
    expect(selectPartners(all, { filters: { id: 'demo:3' } }).items).toEqual([
      others[1],
    ]);
    expect(selectPartners(all, { text: 'zebra crossing' }).total).toBe(0);
  });

  it('finds nobody by their email', () => {
    const one = { ...partner, email: 'zebra-crossing' };

    expect(selectPartners([one], { text: 'zebra-crossing' }).total).toBe(0);
  });
});
