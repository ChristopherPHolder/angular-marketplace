// Written by `npm run libraries` from the plan. Changes are overwritten.
import { AreaBlocks } from '@marketplace/core/areas/util';

export const blocks: AreaBlocks = {
  modules: [
    {
      name: 'advertising/campaigns',
      label: 'Campaigns',
      area: 'advertising',
      about: 'Being seen for money.',
      uses: ['advertising/budgets', 'advertising/creatives'],
    },
    {
      name: 'advertising/boosts',
      label: 'Boosts',
      area: 'advertising',
      about: 'A push for one listing.',
      uses: ['advertising/campaigns'],
    },
    {
      name: 'advertising/creatives',
      label: 'Creatives',
      area: 'advertising',
      about: 'What an ad looks like.',
    },
    {
      name: 'advertising/budgets',
      label: 'Budgets',
      area: 'advertising',
      about: 'What ads may cost.',
    },
    {
      name: 'advertising/reports',
      label: 'Reports',
      area: 'advertising',
      about: 'Whether ads were worth it.',
      uses: ['advertising/campaigns'],
    },
  ],
  pages: [
    {
      name: 'advertising/campaigns/ad-campaigns',
      label: 'Ad campaigns',
      module: 'advertising/campaigns',
      path: 'advertising/campaigns',
      kind: 'workspace',
    },
    {
      name: 'advertising/campaigns/ad-campaign',
      label: 'Ad campaign',
      module: 'advertising/campaigns',
      path: 'advertising/campaigns/ad-campaign',
      about: 'campaigns',
      kind: 'workspace',
    },
    {
      name: 'advertising/campaigns/create-a-campaign',
      label: 'Create a campaign',
      module: 'advertising/campaigns',
      path: 'advertising/campaigns/create-a-campaign',
      kind: 'workspace',
    },
    {
      name: 'advertising/boosts/boost-a-listing',
      label: 'Boost a listing',
      module: 'advertising/boosts',
      path: 'advertising/boosts',
      kind: 'workspace',
    },
    {
      name: 'advertising/creatives/creative-editor',
      label: 'Creative editor',
      module: 'advertising/creatives',
      path: 'advertising/creatives',
      kind: 'workspace',
    },
    {
      name: 'advertising/budgets/budgets',
      label: 'Budgets',
      module: 'advertising/budgets',
      path: 'advertising/budgets',
      kind: 'workspace',
    },
    {
      name: 'advertising/reports/ad-report',
      label: 'Ad report',
      module: 'advertising/reports',
      path: 'advertising/reports',
      kind: 'workspace',
    },
  ],
  widgets: [
    {
      name: 'advertising/campaigns/campaign-status',
      label: 'Campaign status',
      module: 'advertising/campaigns',
    },
    {
      name: 'advertising/boosts/sponsored-listings',
      label: 'Sponsored listings',
      module: 'advertising/boosts',
      designs: ['in-a-grid', 'carousel', 'one-by-one'],
    },
    {
      name: 'advertising/boosts/sponsored-sellers',
      label: 'Sponsored sellers',
      module: 'advertising/boosts',
      like: 'records/explorer/record-list',
    },
    {
      name: 'advertising/creatives/ad-preview',
      label: 'Ad preview',
      module: 'advertising/creatives',
      like: 'records/explorer/record-spotlight',
    },
    {
      name: 'advertising/budgets/budget-left',
      label: 'Budget left',
      module: 'advertising/budgets',
    },
    {
      name: 'advertising/reports/ad-performance',
      label: 'Ad performance',
      module: 'advertising/reports',
    },
  ],
  widgetSettings: {
    'advertising/campaigns/campaign-status': () =>
      import('@marketplace/advertising/campaigns/widget-campaign-status').then(
        (m) => m.campaignStatusSettings,
      ),
    'advertising/boosts/sponsored-listings': () =>
      import('@marketplace/advertising/boosts/widget-sponsored-listings').then(
        (m) => m.sponsoredListingsSettings,
      ),
    'advertising/budgets/budget-left': () =>
      import('@marketplace/advertising/budgets/widget-budget-left').then(
        (m) => m.budgetLeftSettings,
      ),
    'advertising/reports/ad-performance': () =>
      import('@marketplace/advertising/reports/widget-ad-performance').then(
        (m) => m.adPerformanceSettings,
      ),
  },
};
