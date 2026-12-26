import { KindViews } from '@marketplace/core/kinds/util';
import { Item, ITEM_KIND } from '@marketplace/entities/item/model';
import { ItemHighlight } from './item-highlight/item-highlight';

/** What only items have, for the views and pages that all kinds share. */
export const ITEM_VIEWS: KindViews<Item> = {
  kind: ITEM_KIND,
  highlight: ItemHighlight,
};
