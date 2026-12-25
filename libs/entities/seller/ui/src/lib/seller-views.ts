import { KindViews } from '@marketplace/core/kinds/util';
import { Seller, SELLER_KIND } from '@marketplace/entities/seller/model';
import { SellerHighlight } from './seller-highlight/seller-highlight';

/** What only sellers have, for the views and pages that all kinds share. */
export const SELLER_VIEWS: KindViews<Seller> = {
  kind: SELLER_KIND,
  highlight: SellerHighlight,
  hasWidgets: true,
};
