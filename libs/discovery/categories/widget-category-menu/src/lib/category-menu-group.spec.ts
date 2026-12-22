import { categoryMother } from '@marketplace/entities/category/testing';
import { groupCategories } from './category-menu-group';

describe(groupCategories, () => {
  it('puts what belongs to something below it', () => {
    const groups = groupCategories([
      categoryMother.build({
        id: 'demo:1',
        name: 'Bikes',
        parentId: undefined,
      }),
      categoryMother.build({
        id: 'demo:2',
        name: 'Road bikes',
        parentId: 'demo:1',
      }),
    ]);

    expect(groups).toMatchObject([
      { category: { name: 'Bikes' }, children: [{ name: 'Road bikes' }] },
    ]);
  });

  it('keeps one whose parent is hidden', () => {
    const groups = groupCategories([
      categoryMother.build({ name: 'Road bikes', parentId: 'demo:9' }),
    ]);

    expect(groups).toMatchObject([
      { category: { name: 'Road bikes' }, children: [] },
    ]);
  });
});
