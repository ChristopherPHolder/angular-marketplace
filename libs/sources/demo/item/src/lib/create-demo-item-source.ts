import type { DataSource } from '@marketplace/core/sources/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import {
  Item,
  ITEM_KIND,
  itemCompleteness,
  ItemDraft,
  itemProblem,
  missingItemDetails,
} from '@marketplace/entities/item/model';
import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import { ItemRecord, makeItems } from './make-items';

/** Items that live in memory. What people change stays until the server stops. */
export function createDemoItemSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): DataSource<Item, ItemDraft> {
  const demo = connection.market(market);

  const settle = (item: ItemRecord): Item => ({
    ...item,
    categoryName: demo.nameOf('category', item.categoryId),
    missing: missingItemDetails(item),
    completeness: itemCompleteness(item),
  });
  const table = demo.tableOf(ITEM_KIND, makeItems, settle);

  return demoSource<Item, ItemDraft, ItemRecord>({
    kind: ITEM_KIND,
    table,
    begin: (draft, id, now) => ({
      status: 'draft',
      updatedAt: now,
      ...draft,
      id,
    }),
    settle,
    touch: (item, now) => ({ ...item, updatedAt: now }),

    problem: (after) => itemProblem(after),
  });
}
