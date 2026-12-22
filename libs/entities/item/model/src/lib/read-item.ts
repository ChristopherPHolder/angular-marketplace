import type { Item } from './item';
import { ITEM_KIND_OPTIONS, ITEM_STATUSES } from './item-options';
import {
  listOf,
  moment,
  money,
  number,
  object,
  oneOf,
  picture,
  text,
} from './readers';

const read = object<Item>(
  {
    id: text,
    status: oneOf(ITEM_STATUSES),
    name: text,
    number: text,
    kind: oneOf(ITEM_KIND_OPTIONS),
    categoryId: text,
    categoryName: text,
    pictures: listOf(picture),
    price: money,
    missing: listOf(text),
    completeness: number,
    updatedAt: moment,
  },
  {
    barcode: text,
    brand: text,
    description: text,
    weight: number,
  },
);

/**
 * Reads what arrived over the network. Without a part that is always there,
 * it is `undefined`, so nothing half-finished gets on a page.
 */
export function readItem(value: unknown): Item | undefined {
  return read(value);
}
