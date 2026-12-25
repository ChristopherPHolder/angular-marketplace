import type { Book } from '@marketplace/sources/made-up/stand-in';

import { ownNumber, numberIn } from '@marketplace/sources/made-up/stand-in';
import { Image } from './formats';

/** A shelf of the shop. */
export interface ShopCollection {
  readonly id: string;
  readonly status: string;
  readonly title: string;
  readonly handle: string;
  readonly parent_id: string | null;
  readonly parent_name: string | null;
  readonly description: string | null;
  readonly image: Image | null;
  readonly product_types: readonly string[];
  readonly sort_order: number;
  readonly products_count: number;
  readonly featured: boolean;
}

/** What can be said about one. The rest is up to them. */
export type ShopCollectionInput = Omit<
  ShopCollection,
  'id' | 'parent_name' | 'products_count'
>;

/** What is there on the first day. */
export function firstCollections({
  world,
  chance,
}: Book): readonly ShopCollection[] {
  return world.categories.map((category, index) => {
    const parentId = category.parentId;
    return {
      id: `col_${index + 1}`,
      status: chance.weighted({ VISIBLE: 9, HIDDEN: 1 }),
      title: category.name,
      handle: category.path,
      parent_id: parentId ? `col_${ownNumber(parentId)}` : null,
      parent_name: parentId ? (world.nameOf('category', parentId) ?? '') : null,
      description: chance.happens(0.6)
        ? chance.pick([
            'Checked, cleaned and ready to go.',
            'Hard to find anywhere else.',
          ])
        : null,
      image: null,
      product_types: [category.type],
      sort_order: index + 1,
      products_count: world.listings.filter(
        ({ categoryId }) => categoryId === category.id,
      ).length,
      featured: index < 3,
    };
  });
}

/** Fills in what they add themselves when somebody makes one. */
export function newShopCollection(
  input: ShopCollectionInput,
  id: string,
  { world }: Book,
): ShopCollection {
  return {
    parent_name: input.parent_id
      ? (world.nameOf('category', `demo:${numberIn(input.parent_id)}`) ??
        input.parent_id)
      : null,
    products_count: 0,
    ...input,
    id,
  };
}
