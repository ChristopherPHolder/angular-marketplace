import { KindViews } from '@marketplace/core/kinds/util';
import { Payout, PAYOUT_KIND } from '@marketplace/entities/payout/model';
import { PayoutHighlight } from './payout-highlight/payout-highlight';

/** What only payouts have, for the views and pages that all kinds share. */
export const PAYOUT_VIEWS: KindViews<Payout> = {
  kind: PAYOUT_KIND,
  highlight: PayoutHighlight,
};
