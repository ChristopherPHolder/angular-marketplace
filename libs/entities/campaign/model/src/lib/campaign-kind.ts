import { describeKind } from '@marketplace/core/kinds/util';

import type { Campaign } from './campaign';
import {
  CAMPAIGN_GOAL_OPTIONS,
  CAMPAIGN_PLACEMENT_OPTIONS,
  CAMPAIGN_STATUSES,
} from './campaign-options';

/** Everything the shared views, pages, stores and sources know about campaigns. */
export const CAMPAIGN_KIND = describeKind<Campaign>({
  name: 'campaign',
  plural: 'campaigns',
  label: 'Campaign',
  labelMany: 'Campaigns',
  icon: 'sparkles',
  title: 'name',
  sort: '-startsAt',
  search: ['name', 'advertiserName', 'audience'],
  statuses: CAMPAIGN_STATUSES,
  way: ['draft', 'review', 'running', 'ended'],
  look: {
    image: 'picture',
    subtitle: 'advertiserName',
    amount: 'budget',
    facts: ['goal', 'clicks', 'startsAt'],
    moment: 'startsAt',
    highlighted: ['budget', 'spent', 'impressions', 'clicks'],
  },
  fields: [
    { name: 'name', label: 'Name', kind: 'text' },
    {
      name: 'advertiserId',
      label: 'Run by',
      kind: 'reference',
      to: 'seller',
      nameField: 'advertiserName',
      home: 'listing/sellers',
    },
    {
      name: 'goal',
      label: 'Goal',
      kind: 'choice',
      options: CAMPAIGN_GOAL_OPTIONS,
    },
    {
      name: 'placement',
      label: 'Shown',
      kind: 'choice',
      options: CAMPAIGN_PLACEMENT_OPTIONS,
    },
    { name: 'listingIds', label: 'Listings', kind: 'list', to: 'listing' },
    {
      name: 'promotionId',
      label: 'Promotion',
      kind: 'reference',
      optional: true,
      to: 'promotion',
      nameField: 'promotionName',
    },
    { name: 'picture', label: 'Picture', kind: 'picture', optional: true },
    { name: 'audience', label: 'For', kind: 'text' },
    { name: 'budget', label: 'Budget', kind: 'money', optional: true },
    {
      name: 'spent',
      label: 'Spent',
      kind: 'money',
      optional: true,
      system: true,
    },
    {
      name: 'impressions',
      label: 'Shown',
      kind: 'number',
      optional: true,
      system: true,
    },
    {
      name: 'clicks',
      label: 'Clicks',
      kind: 'number',
      optional: true,
      system: true,
    },
    {
      name: 'sales',
      label: 'Sales',
      kind: 'number',
      optional: true,
      system: true,
    },
    { name: 'startsAt', label: 'Starts', kind: 'date' },
    { name: 'endsAt', label: 'Ends', kind: 'date', optional: true },
  ],
});
