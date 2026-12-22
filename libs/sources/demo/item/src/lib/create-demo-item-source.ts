import type { MarketConfiguration } from '@marketplace/core/configuration/util';

import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import type { ItemSource } from '@marketplace/entities/item/contract';
import {
  Item,
  ItemDraft,
  canItemBecome,
  itemTitle,
  selectItems,
  itemCompleteness,
  itemProblem,
  missingItemDetails,
} from '@marketplace/entities/item/model';

import { ItemRecord, makeItems } from './make-items';

/** Items that live in memory. What people change stays until the server stops. */
export function createDemoItemSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): ItemSource {
  const demo = connection.market(market);

  const settle = (item: ItemRecord): Item => ({
    ...item,
    categoryName: demo.nameOf('category', item.categoryId),
    missing: missingItemDetails(item),
    completeness: itemCompleteness(item),
  });
  const table = demo.table<Item>('item', itemTitle, (start, chance) =>
    makeItems(start, chance).map(settle),
  );

  return demoSource<Item, ItemDraft, ItemRecord>({
    label: 'item',
    table,
    select: selectItems,
    begin: (draft, id) => ({
      status: 'draft',
      updatedAt: demo.at(0),
      ...draft,
      id,
    }),
    settle,
    touch: (item) => ({ ...item, updatedAt: demo.at(0) }),

    canBecome: canItemBecome,
    problem: (after) => itemProblem(after),
  });
}
