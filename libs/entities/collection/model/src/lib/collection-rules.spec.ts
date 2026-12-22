import type { Collection } from './collection';
import {
  canCollectionBecome,
  isCollectionOpen,
  isInCollection,
  nextCollectionStatuses,
  toggleInCollection,
} from './collection-rules';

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
  it('goes from draft only where it may', () => {
    const one = create({ status: 'draft' });

    expect(nextCollectionStatuses(one)).toEqual(['published']);
    expect(canCollectionBecome(one, 'published')).toBe(true);
    expect(canCollectionBecome(one, 'archived')).toBe(false);
  });

  it('knows when there is nothing left to do', () => {
    expect(isCollectionOpen(create({ status: 'draft' }))).toBe(true);
    expect(isCollectionOpen(create({ status: 'published' }))).toBe(false);
  });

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
