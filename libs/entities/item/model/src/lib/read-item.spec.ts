import { readItem } from './read-item';
import { itemWords, selectItems } from './select-items';
import type { Item } from './item';

const item: Item = {
  id: 'demo:1',
  status: 'draft',
  name: 'Comet 3',
  number: 'N-1001',
  kind: 'single',
  categoryId: 'demo:1',
  categoryName: 'Somebody',
  pictures: [],
  price: { amount: 20, currency: 'EUR' },
  missing: ['A description'],
  completeness: 40,
  updatedAt: '2026-03-09T12:00:00Z',
};

describe(readItem, () => {
  it('reads what we send, and nothing else', () => {
    expect(readItem({ ...item, surprise: true })).toEqual(item);
  });

  it('refuses it without name', () => {
    expect(readItem({ ...item, name: undefined })).toBeUndefined();
    expect(readItem({ ...item, status: 'made-up' })).toBeUndefined();
    expect(readItem('a text')).toBeUndefined();
  });

  it('leaves out an optional part it does not understand', () => {
    expect(readItem({ ...item, barcode: Symbol() })).toEqual(item);
  });
});

describe(selectItems, () => {
  it('finds by words and exact values, in pages', () => {
    const others = [2, 3, 4].map((id) => ({ ...item, id: `demo:${id}` }));
    const all = [item, ...others];

    expect(itemWords(item)).toContain('Comet 3');
    expect(
      selectItems(all, { text: 'comet', sort: '-id', pageSize: 3 }),
    ).toMatchObject({
      items: [{ id: 'demo:4' }, { id: 'demo:3' }, { id: 'demo:2' }],
      total: 4,
    });
    expect(selectItems(all, { filters: { id: 'demo:3' } }).items).toEqual([
      others[1],
    ]);
    expect(selectItems(all, { text: 'zebra crossing' }).total).toBe(0);
  });
});
