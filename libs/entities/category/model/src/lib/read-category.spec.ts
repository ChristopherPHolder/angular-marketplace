import { readCategory } from './read-category';
import { categoryWords, selectCategories } from './select-categories';
import type { Category } from './category';

const category: Category = {
  id: 'demo:1',
  status: 'visible',
  name: 'New in',
  path: 'new-in',
  marketId: 'demo:1',
  marketName: 'Somebody',
  types: ['item'],
  position: 1,
  listings: 0,
  featured: false,
};

describe(readCategory, () => {
  it('reads what we send, and nothing else', () => {
    expect(readCategory({ ...category, surprise: true })).toEqual(category);
  });

  it('refuses it without name', () => {
    expect(readCategory({ ...category, name: undefined })).toBeUndefined();
    expect(readCategory({ ...category, status: 'made-up' })).toBeUndefined();
    expect(readCategory('a text')).toBeUndefined();
  });

  it('leaves out an optional part it does not understand', () => {
    expect(readCategory({ ...category, description: Symbol() })).toEqual(
      category,
    );
  });
});

describe(selectCategories, () => {
  it('finds by words and exact values, in pages', () => {
    const others = [2, 3, 4].map((id) => ({ ...category, id: `demo:${id}` }));
    const all = [category, ...others];

    expect(categoryWords(category)).toContain('New in');
    expect(
      selectCategories(all, { text: 'new', sort: '-id', pageSize: 3 }),
    ).toMatchObject({
      items: [{ id: 'demo:4' }, { id: 'demo:3' }, { id: 'demo:2' }],
      total: 4,
    });
    expect(selectCategories(all, { filters: { id: 'demo:3' } }).items).toEqual([
      others[1],
    ]);
    expect(selectCategories(all, { text: 'zebra crossing' }).total).toBe(0);
  });
});
