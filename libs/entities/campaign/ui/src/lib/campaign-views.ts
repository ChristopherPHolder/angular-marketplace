import { KindViews } from '@marketplace/core/kinds/util';
import { Campaign, CAMPAIGN_KIND } from '@marketplace/entities/campaign/model';
import { CampaignHighlight } from './campaign-highlight/campaign-highlight';

/** What only campaigns have, for the views and pages that all kinds share. */
export const CAMPAIGN_VIEWS: KindViews<Campaign> = {
  kind: CAMPAIGN_KIND,
  highlight: CampaignHighlight,
};
