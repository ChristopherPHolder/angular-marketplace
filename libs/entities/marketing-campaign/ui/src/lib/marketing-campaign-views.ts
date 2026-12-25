import { KindViews } from '@marketplace/core/kinds/util';
import {
  MarketingCampaign,
  MARKETING_CAMPAIGN_KIND,
} from '@marketplace/entities/marketing-campaign/model';
import { MarketingCampaignHighlight } from './marketing-campaign-highlight/marketing-campaign-highlight';

/** What only marketing campaigns have, for the views and pages that all kinds share. */
export const MARKETING_CAMPAIGN_VIEWS: KindViews<MarketingCampaign> = {
  kind: MARKETING_CAMPAIGN_KIND,
  highlight: MarketingCampaignHighlight,
};
