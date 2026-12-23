import { readRequisition } from './read-requisition';
import { requisitionWords, selectRequisitions } from './select-requisitions';
import type { Requisition } from './requisition';

const requisition: Requisition = {
  id: 'demo:1',
  status: 'draft',
  title: 'Lamps for the reading room',
  requesterId: 'demo:1',
  requesterName: 'Somebody',
  companyId: 'demo:1',
  companyName: 'Somebody',
  quantity: 1,
  unitPrice: { amount: 10, currency: 'EUR' },
  total: { amount: 10, currency: 'EUR' },
  createdAt: '2026-03-09T12:00:00Z',
};

describe(readRequisition, () => {
  it('reads what we send, and nothing else', () => {
    expect(readRequisition({ ...requisition, surprise: true })).toEqual(
      requisition,
    );
  });

  it('refuses it without title', () => {
    expect(
      readRequisition({ ...requisition, title: undefined }),
    ).toBeUndefined();
    expect(
      readRequisition({ ...requisition, status: 'made-up' }),
    ).toBeUndefined();
    expect(readRequisition('a text')).toBeUndefined();
  });

  it('leaves out an optional part it does not understand', () => {
    expect(readRequisition({ ...requisition, reason: Symbol() })).toEqual(
      requisition,
    );
  });
});

describe(selectRequisitions, () => {
  it('finds by words and exact values, in pages', () => {
    const others = [2, 3, 4].map((id) => ({
      ...requisition,
      id: `demo:${id}`,
    }));
    const all = [requisition, ...others];

    expect(requisitionWords(requisition)).toContain(
      'Lamps for the reading room',
    );
    expect(
      selectRequisitions(all, { text: 'lamps', sort: '-id', pageSize: 3 }),
    ).toMatchObject({
      items: [{ id: 'demo:4' }, { id: 'demo:3' }, { id: 'demo:2' }],
      total: 4,
    });
    expect(
      selectRequisitions(all, { filters: { id: 'demo:3' } }).items,
    ).toEqual([others[1]]);
    expect(selectRequisitions(all, { text: 'zebra crossing' }).total).toBe(0);
  });
});
