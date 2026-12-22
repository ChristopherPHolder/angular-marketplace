import { readCollection } from './read-collection';
import { collectionWords, selectCollections } from './select-collections';
import type { Collection } from './collection';

const collection: Collection = {
  id: 'demo:1',
  status: 'draft',
  name: 'Quiet mornings',
  curator: 'The editors',
  kind: 'editorial',
  listingIds: ['demo:1'],
  followers: 3,
  featured: false,
  updatedAt: '2026-03-09T12:00:00Z',
};

describe(readCollection, () => {
  it('reads what we send, and nothing else', () => {
    expect(readCollection({ ...collection, surprise: true })).toEqual(
      collection,
    );
  });

  it('refuses it without name', () => {
    expect(readCollection({ ...collection, name: undefined })).toBeUndefined();
    expect(
      readCollection({ ...collection, status: 'made-up' }),
    ).toBeUndefined();
    expect(readCollection('a text')).toBeUndefined();
  });

  it('leaves out an optional part it does not understand', () => {
    expect(readCollection({ ...collection, description: Symbol() })).toEqual(
      collection,
    );
  });
});

describe(selectCollections, () => {
  it('finds by words and exact values, in pages', () => {
    const others = [2, 3, 4].map((id) => ({ ...collection, id: `demo:${id}` }));
    const all = [collection, ...others];

    expect(collectionWords(collection)).toContain('Quiet mornings');
    expect(
      selectCollections(all, { text: 'quiet', sort: '-id', pageSize: 3 }),
    ).toMatchObject({
      items: [{ id: 'demo:4' }, { id: 'demo:3' }, { id: 'demo:2' }],
      total: 4,
    });
    expect(selectCollections(all, { filters: { id: 'demo:3' } }).items).toEqual(
      [others[1]],
    );
    expect(selectCollections(all, { text: 'zebra crossing' }).total).toBe(0);
  });
});
