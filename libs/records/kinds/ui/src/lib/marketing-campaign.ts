import {
  MarketingCampaignCard,
  MarketingCampaignHighlight,
  MarketingCampaignInspector,
  MarketingCampaignLabel,
  MarketingCampaignRow,
  MarketingCampaignWays,
} from '@marketplace/entities/marketing-campaign/ui';
import { RecordViews } from '@marketplace/records/parts/util';

/** What draws marketing campaigns. */
export const marketingCampaignViews: RecordViews = {
  input: 'marketingCampaign',
  inputs: 'marketingCampaigns',
  ways: MarketingCampaignWays,
  row: MarketingCampaignRow,
  card: MarketingCampaignCard,
  label: MarketingCampaignLabel,
  inspector: MarketingCampaignInspector,
  looks: [
    MarketingCampaignLabel,
    MarketingCampaignHighlight,
    MarketingCampaignCard,
  ],
};
