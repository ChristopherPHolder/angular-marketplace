import { readTill } from './read-till';
import { tillWords, selectTills } from './select-tills';
import type { Till } from './till';

const till: Till = {
  id: 'demo:1',
  status: 'closed',
  name: 'Front counter',
  storeId: 'demo:1',
  storeName: 'Somebody',
  float: { amount: 50, currency: 'EUR' },
  expected: { amount: 300, currency: 'EUR' },
  sales: 0,
};

describe(readTill, () => {
  it('reads what we send, and nothing else', () => {
    expect(readTill({ ...till, surprise: true })).toEqual(till);
  });

  it('refuses it without name', () => {
    expect(readTill({ ...till, name: undefined })).toBeUndefined();
    expect(readTill({ ...till, status: 'made-up' })).toBeUndefined();
    expect(readTill('a text')).toBeUndefined();
  });

  it('leaves out an optional part it does not understand', () => {
    expect(readTill({ ...till, counted: Symbol() })).toEqual(till);
  });
});

describe(selectTills, () => {
  it('finds by words and exact values, in pages', () => {
    const others = [2, 3, 4].map((id) => ({ ...till, id: `demo:${id}` }));
    const all = [till, ...others];

    expect(tillWords(till)).toContain('Front counter');
    expect(
      selectTills(all, { text: 'front', sort: '-id', pageSize: 3 }),
    ).toMatchObject({
      items: [{ id: 'demo:4' }, { id: 'demo:3' }, { id: 'demo:2' }],
      total: 4,
    });
    expect(selectTills(all, { filters: { id: 'demo:3' } }).items).toEqual([
      others[1],
    ]);
    expect(selectTills(all, { text: 'zebra crossing' }).total).toBe(0);
  });
});
