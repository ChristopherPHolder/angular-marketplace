import type { Catalog } from './catalog';
import {
  canCatalogBecome,
  catalogProblem,
  isCatalogOpen,
  nextCatalogStatuses,
} from './catalog-rules';

const catalog: Catalog = {
  id: 'demo:1',
  status: 'draft',
  name: 'Spring collection',
  listingIds: ['demo:1'],
  language: 'en',
  updatedAt: '2026-03-09T12:00:00Z',
};
const create = (changes: Partial<Catalog> = {}): Catalog => ({
  ...catalog,
  ...changes,
});

describe('the rules of a catalog', () => {
  it('goes from draft only where it may', () => {
    const one = create({ status: 'draft' });

    expect(nextCatalogStatuses(one)).toEqual(['published', 'archived']);
    expect(canCatalogBecome(one, 'published')).toBe(true);
  });

  it('knows when there is nothing left to do', () => {
    expect(isCatalogOpen(create({ status: 'draft' }))).toBe(true);
    expect(isCatalogOpen(create({ status: 'archived' }))).toBe(false);
  });

  it('says what is wrong', () => {
    expect(
      catalogProblem(create({ status: 'published', listingIds: [] })),
    ).toBe('Put something in it first');
    expect(catalogProblem(create({ status: 'published' }))).toBeUndefined();
  });
});
