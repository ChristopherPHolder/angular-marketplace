import type { Category } from './category';
import { CATEGORY_STATUSES } from './category-options';
import { flag, listOf, number, object, oneOf, picture, text } from './readers';

const read = object<Category>(
  {
    id: text,
    status: oneOf(CATEGORY_STATUSES),
    name: text,
    path: text,
    marketId: text,
    marketName: text,
    types: listOf(text),
    position: number,
    listings: number,
    featured: flag,
  },
  {
    parentId: text,
    parentName: text,
    description: text,
    picture: picture,
  },
);

/**
 * Reads what arrived over the network. Without a part that is always there,
 * it is `undefined`, so nothing half-finished gets on a page.
 */
export function readCategory(value: unknown): Category | undefined {
  return read(value);
}
