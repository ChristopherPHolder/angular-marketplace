import { describeKind } from '@marketplace/core/kinds/util';

import type { MarketingCampaign } from './marketing-campaign';
import {
  MARKETING_CAMPAIGN_CHANNEL_OPTIONS,
  MARKETING_CAMPAIGN_STATUSES,
} from './marketing-campaign-options';

/** Everything the shared views, pages, stores and sources know about marketing campaigns. */
export const MARKETING_CAMPAIGN_KIND = describeKind<MarketingCampaign>({
  name: 'marketing-campaign',
  plural: 'marketing-campaigns',
  label: 'Marketing campaign',
  labelMany: 'Marketing campaigns',
  icon: 'bell',
  title: 'name',
  sort: '-startsAt',
  search: ['name', 'subject', 'audience'],
  statuses: MARKETING_CAMPAIGN_STATUSES,
  way: ['draft', 'scheduled', 'running', 'done'],
  look: {
    image: 'picture',
    subtitle: 'subject',
    amount: 'budget',
    facts: ['channel', 'audience', 'startsAt'],
    text: 'message',
    moment: 'startsAt',
  },
  fields: [
    { name: 'name', label: 'Name', kind: 'text' },
    {
      name: 'channel',
      label: 'Sent by',
      kind: 'choice',
      options: MARKETING_CAMPAIGN_CHANNEL_OPTIONS,
    },
    { name: 'subject', label: 'Subject', kind: 'text' },
    { name: 'message', label: 'Message', kind: 'long-text' },
    { name: 'picture', label: 'Picture', kind: 'picture', optional: true },
    { name: 'audience', label: 'For whom', kind: 'text' },
    { name: 'budget', label: 'Budget', kind: 'money' },
    { name: 'spent', label: 'Spent', kind: 'money', system: true },
    { name: 'sent', label: 'Sent', kind: 'number', system: true },
    { name: 'opened', label: 'Opened', kind: 'number', system: true },
    { name: 'clicked', label: 'Clicked', kind: 'number', system: true },
    { name: 'startsAt', label: 'Starts', kind: 'date' },
    { name: 'endsAt', label: 'Ends', kind: 'date', optional: true },
  ],
});
