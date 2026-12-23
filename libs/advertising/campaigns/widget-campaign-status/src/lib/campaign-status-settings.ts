import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readCampaignStatusOptions } from './campaign-status-options';

/** What the studio asks about “Campaign status”. */
export const campaignstatusSettings = widgetSettings(
  readCampaignStatusOptions,
  [
    { name: 'title', label: 'Heading', type: 'text' },
    {
      name: 'whenEmpty',
      label: 'When there is nothing to show',
      type: 'choice',
      options: toOptions(['hide', 'say']),
    },
  ],
);
