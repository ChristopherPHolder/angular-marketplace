import { ourWord } from '@marketplace/core/sources/util';
import {
  ShopCollection,
  ShopCollectionInput,
  fromOwnId,
  toOwnId,
  fromImage,
  toImage,
} from '@marketplace/sources/commerce-platform/connection';
import type {
  Category,
  CategoryDraft,
} from '@marketplace/entities/category/model';

/** What they call it. */
const STATUS_WORDS: Readonly<Record<Category['status'], string>> = {
  visible: 'VISIBLE',
  hidden: 'HIDDEN',
};

/** A shelf of the shop. As a category of ours. */
export function toCategory(shopCollection: ShopCollection): Category {
  return {
    id: fromOwnId(shopCollection.id),
    status: ourWord(STATUS_WORDS, shopCollection.status, 'visible'),
    name: shopCollection.title,
    path: shopCollection.handle,
    parentId:
      shopCollection.parent_id === null
        ? undefined
        : fromOwnId(shopCollection.parent_id),
    parentName: shopCollection.parent_name ?? undefined,
    description: shopCollection.description ?? undefined,
    picture:
      shopCollection.image === null
        ? undefined
        : fromImage(shopCollection.image),
    types: shopCollection.product_types,
    position: shopCollection.sort_order,
    listings: shopCollection.products_count,
    featured: shopCollection.featured,
    // They don't know these.
    marketId: 'demo:1',
    marketName: '',
  };
}

export function fromCategory(category: CategoryDraft): ShopCollectionInput {
  return {
    status: STATUS_WORDS[category.status ?? 'visible'],
    title: category.name,
    handle: category.path,
    parent_id:
      category.parentId === undefined ? null : toOwnId(category.parentId),
    description: category.description ?? null,
    image: category.picture === undefined ? null : toImage(category.picture),
    product_types: category.types,
    sort_order: category.position,
    featured: category.featured,
  };
}
