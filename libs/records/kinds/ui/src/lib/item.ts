import {
  ItemCard,
  ItemHighlight,
  ItemInspector,
  ItemLabel,
  ItemRow,
  ItemTile,
  ItemWays,
} from '@marketplace/entities/item/ui';
import { RecordViews } from '@marketplace/records/parts/util';

/** What draws items. */
export const itemViews: RecordViews = {
  input: 'item',
  inputs: 'items',
  ways: ItemWays,
  row: ItemRow,
  card: ItemCard,
  label: ItemLabel,
  inspector: ItemInspector,
  looks: [ItemLabel, ItemHighlight, ItemCard, ItemTile],
};
