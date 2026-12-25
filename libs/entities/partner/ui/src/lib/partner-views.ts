import { KindViews } from '@marketplace/core/kinds/util';
import { Partner, PARTNER_KIND } from '@marketplace/entities/partner/model';
import { PartnerHighlight } from './partner-highlight/partner-highlight';

/** What only partners have, for the views and pages that all kinds share. */
export const PARTNER_VIEWS: KindViews<Partner> = {
  kind: PARTNER_KIND,
  highlight: PartnerHighlight,
};
