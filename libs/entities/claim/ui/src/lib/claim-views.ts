import { KindViews } from '@marketplace/core/kinds/util';
import { Claim, CLAIM_KIND } from '@marketplace/entities/claim/model';
import { ClaimHighlight } from './claim-highlight/claim-highlight';

/** What only claims have, for the views and pages that all kinds share. */
export const CLAIM_VIEWS: KindViews<Claim> = {
  kind: CLAIM_KIND,
  highlight: ClaimHighlight,
};
