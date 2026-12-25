import { KindViews } from '@marketplace/core/kinds/util';
import { Lot, LOT_KIND } from '@marketplace/entities/lot/model';
import { LotHighlight } from './lot-highlight/lot-highlight';

/** What only lots have, for the views and pages that all kinds share. */
export const LOT_VIEWS: KindViews<Lot> = {
  kind: LOT_KIND,
  highlight: LotHighlight,
};
