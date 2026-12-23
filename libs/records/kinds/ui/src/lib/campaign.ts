import {
  CampaignCard,
  CampaignHighlight,
  CampaignInspector,
  CampaignLabel,
  CampaignWays,
} from '@marketplace/entities/campaign/ui';
import { RecordViews } from '@marketplace/records/parts/util';

/** What draws campaigns. */
export const campaignViews: RecordViews = {
  input: 'campaign',
  inputs: 'campaigns',
  ways: CampaignWays,
  row: CampaignCard,
  card: CampaignCard,
  label: CampaignLabel,
  inspector: CampaignInspector,
  looks: [CampaignLabel, CampaignHighlight, CampaignCard],
};
