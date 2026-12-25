import type { Book } from '@marketplace/sources/made-up/stand-in';

import { ownNumber } from '@marketplace/sources/made-up/stand-in';

/** Where something belongs on their side. */
export interface Department {
  readonly id: string;
  readonly status: string;
  readonly name: string;
  readonly slug: string;
  readonly parentId: string | null;
  readonly parentName: string | null;
  readonly text: string | null;
  readonly imageUrl: string | null;
  readonly productTypes: readonly string[];
  readonly rank: number;
  readonly adCount: number;
  readonly onFrontPage: boolean;
}

/** What is there on the first day. */
export function firstDepartments({
  world,
  chance,
}: Book): readonly Department[] {
  return world.categories.map((category, index) => {
    const parentId = category.parentId;
    return {
      id: `d${index + 1}`,
      status: chance.weighted({ visible: 1 }),
      name: category.name,
      slug: category.path,
      parentId: parentId ? `d${ownNumber(parentId)}` : null,
      parentName: parentId ? (world.nameOf('category', parentId) ?? '') : null,
      text: null,
      imageUrl: null,
      productTypes: [category.type],
      rank: index + 1,
      adCount: world.listings.filter(
        ({ categoryId }) => categoryId === category.id,
      ).length,
      onFrontPage: index < 4,
    };
  });
}
