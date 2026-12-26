import { KindViews } from '@marketplace/core/kinds/util';
import {
  StockItem,
  STOCK_ITEM_KIND,
} from '@marketplace/entities/stock-item/model';
import { StockItemHighlight } from './stock-item-highlight/stock-item-highlight';

/** What only stock have, for the views and pages that all kinds share. */
export const STOCK_ITEM_VIEWS: KindViews<StockItem> = {
  kind: STOCK_ITEM_KIND,
  highlight: StockItemHighlight,
};
