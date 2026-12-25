import type { Collection } from './collection';
import { isInCollection, toggleInCollection } from './collection-rules';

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
const create = (changes: Partial<Collection> = {}): Collection => ({
  ...collection,
  ...changes,
});

describe('the rules of a collection', () => {
  it('takes a listing in and out', () => {
    const collection = create({ listingIds: ['demo:1'] });

    expect(toggleInCollection(collection, 'demo:2')).toEqual([
      'demo:2',
      'demo:1',
    ]);
    expect(toggleInCollection(collection, 'demo:1')).toEqual([]);
    expect(isInCollection(collection, 'demo:1')).toBe(true);
  });
});
