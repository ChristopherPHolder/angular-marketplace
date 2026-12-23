import {
  ItemLoader,
  ItemRepository,
} from '@marketplace/entities/item/data-access';
import {
  ITEM_KIND_OPTIONS,
  ITEM_STATUSES,
  Item,
  itemTitle,
} from '@marketplace/entities/item/model';
import { recordData } from '@marketplace/records/parts/util';

/** How to load items, and what is worth knowing about each. */
export const itemData = recordData<Item>({
  loader: ItemLoader,
  repository: ItemRepository,
  label: 'Item',
  failed: 'We couldn’t load the items',
  titleOf: itemTitle,
  sort: 'name',
  statuses: ITEM_STATUSES,
  choices: { status: ITEM_STATUSES, kind: ITEM_KIND_OPTIONS },
  columns: [
    { name: 'status', label: 'Status', kind: 'status' },
    { name: 'price', label: 'Price', kind: 'money' },
    { name: 'kind', label: 'Kind', kind: 'choice' },
  ],
});
