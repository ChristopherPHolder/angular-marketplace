import type { Category } from './category';
import {
  canCategoryBecome,
  categoryTrail,
  childCategories,
  isCategoryOpen,
  nextCategoryStatuses,
} from './category-rules';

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
const create = (changes: Partial<Category> = {}): Category => ({
  ...category,
  ...changes,
});

describe('the rules of a category', () => {
  it('goes from visible only where it may', () => {
    const one = create({ status: 'visible' });

    expect(nextCategoryStatuses(one)).toEqual(['hidden']);
    expect(canCategoryBecome(one, 'hidden')).toBe(true);
  });

  it('knows when there is nothing left to do', () => {
    expect(isCategoryOpen(create({ status: 'visible' }))).toBe(false);
    expect(isCategoryOpen(create({ status: 'visible' }))).toBe(false);
  });

  it('finds its way up, even in a circle', () => {
    const top = create({ id: 'demo:1', parentId: 'demo:2' });
    const child = create({ id: 'demo:2', parentId: 'demo:1' });

    expect(categoryTrail(child, [top, child]).map(({ id }) => id)).toEqual([
      'demo:1',
      'demo:2',
    ]);
  });

  it('shows the visible ones below, in order', () => {
    const all = [
      create({ id: 'demo:1', position: 2 }),
      create({ id: 'demo:2', position: 1 }),
      create({ id: 'demo:3', status: 'hidden' }),
      create({ id: 'demo:4', parentId: 'demo:1' }),
    ];

    expect(childCategories(all).map(({ id }) => id)).toEqual([
      'demo:2',
      'demo:1',
    ]);
    expect(childCategories(all, 'demo:1').map(({ id }) => id)).toEqual([
      'demo:4',
    ]);
  });
});
