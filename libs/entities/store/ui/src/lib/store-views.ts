import { KindViews } from '@marketplace/core/kinds/util';
import { Store, STORE_KIND } from '@marketplace/entities/store/model';
import { StoreHighlight } from './store-highlight/store-highlight';

/** What only stores have, for the views and pages that all kinds share. */
export const STORE_VIEWS: KindViews<Store> = {
  kind: STORE_KIND,
  highlight: StoreHighlight,
};
