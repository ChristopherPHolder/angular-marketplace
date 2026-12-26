import { KindViews } from '@marketplace/core/kinds/util';
import {
  PriceList,
  PRICE_LIST_KIND,
} from '@marketplace/entities/price-list/model';
import { PriceListHighlight } from './price-list-highlight/price-list-highlight';

/** What only price lists have, for the views and pages that all kinds share. */
export const PRICE_LIST_VIEWS: KindViews<PriceList> = {
  kind: PRICE_LIST_KIND,
  highlight: PriceListHighlight,
};
