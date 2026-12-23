import { readCatalog } from './read-catalog';
import { catalogWords, selectCatalogs } from './select-catalogs';
import type { Catalog } from './catalog';

const catalog: Catalog = {
  id: 'demo:1',
  status: 'draft',
  name: 'Spring collection',
  listingIds: ['demo:1'],
  language: 'en',
  updatedAt: '2026-03-09T12:00:00Z',
};

describe(readCatalog, () => {
  it('reads what we send, and nothing else', () => {
    expect(readCatalog({ ...catalog, surprise: true })).toEqual(catalog);
  });

  it('refuses it without name', () => {
    expect(readCatalog({ ...catalog, name: undefined })).toBeUndefined();
    expect(readCatalog({ ...catalog, status: 'made-up' })).toBeUndefined();
    expect(readCatalog('a text')).toBeUndefined();
  });

  it('leaves out an optional part it does not understand', () => {
    expect(readCatalog({ ...catalog, summary: Symbol() })).toEqual(catalog);
  });
});

describe(selectCatalogs, () => {
  it('finds by words and exact values, in pages', () => {
    const others = [2, 3, 4].map((id) => ({ ...catalog, id: `demo:${id}` }));
    const all = [catalog, ...others];

    expect(catalogWords(catalog)).toContain('Spring collection');
    expect(
      selectCatalogs(all, { text: 'spring', sort: '-id', pageSize: 3 }),
    ).toMatchObject({
      items: [{ id: 'demo:4' }, { id: 'demo:3' }, { id: 'demo:2' }],
      total: 4,
    });
    expect(selectCatalogs(all, { filters: { id: 'demo:3' } }).items).toEqual([
      others[1],
    ]);
    expect(selectCatalogs(all, { text: 'zebra crossing' }).total).toBe(0);
  });
});
