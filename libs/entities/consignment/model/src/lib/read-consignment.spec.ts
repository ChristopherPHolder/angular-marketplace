import { readConsignment } from './read-consignment';
import { consignmentWords, selectConsignments } from './select-consignments';
import type { Consignment } from './consignment';

const consignment: Consignment = {
  id: 'demo:1',
  status: 'offered',
  title: 'A clock from a railway station',
  description: 'It runs. One glass has a small chip.',
  consignorId: 'demo:1',
  consignorName: 'Somebody',
  estimate: { amount: 50, currency: 'EUR' },
  commission: 5,
  pieces: 1,
  receivedAt: '2026-03-09T12:00:00Z',
};

describe(readConsignment, () => {
  it('reads what we send, and nothing else', () => {
    expect(readConsignment({ ...consignment, surprise: true })).toEqual(
      consignment,
    );
  });

  it('refuses it without title', () => {
    expect(
      readConsignment({ ...consignment, title: undefined }),
    ).toBeUndefined();
    expect(
      readConsignment({ ...consignment, status: 'made-up' }),
    ).toBeUndefined();
    expect(readConsignment('a text')).toBeUndefined();
  });

  it('leaves out an optional part it does not understand', () => {
    expect(readConsignment({ ...consignment, reserve: Symbol() })).toEqual(
      consignment,
    );
  });
});

describe(selectConsignments, () => {
  it('finds by words and exact values, in pages', () => {
    const others = [2, 3, 4].map((id) => ({
      ...consignment,
      id: `demo:${id}`,
    }));
    const all = [consignment, ...others];

    expect(consignmentWords(consignment)).toContain(
      'A clock from a railway station',
    );
    expect(
      selectConsignments(all, { text: 'a', sort: '-id', pageSize: 3 }),
    ).toMatchObject({
      items: [{ id: 'demo:4' }, { id: 'demo:3' }, { id: 'demo:2' }],
      total: 4,
    });
    expect(
      selectConsignments(all, { filters: { id: 'demo:3' } }).items,
    ).toEqual([others[1]]);
    expect(selectConsignments(all, { text: 'zebra crossing' }).total).toBe(0);
  });
});
