// Written by `npm run libraries` from the plan. Changes are overwritten.
import { AreaBlocks } from '@marketplace/core/areas/util';

export const blocks: AreaBlocks = {
  modules: [
    {
      name: 'business/today',
      label: 'Today',
      area: 'business',
      about: 'Buying for a company, at a glance.',
    },
    {
      name: 'business/requisitions',
      label: 'Requisitions',
      area: 'business',
      about: 'Asking to buy something.',
      uses: ['business/cost-centers'],
    },
    {
      name: 'business/approvals',
      label: 'Approvals',
      area: 'business',
      about: 'Saying yes or no to purchases.',
      uses: ['business/requisitions'],
    },
    {
      name: 'business/team-budgets',
      label: 'Team budgets',
      area: 'business',
      about: 'What each team may spend.',
      uses: ['business/cost-centers'],
    },
    {
      name: 'business/order-lists',
      label: 'Order lists',
      area: 'business',
      about: 'Things a company buys again and again.',
    },
    {
      name: 'business/quick-order',
      label: 'Quick order',
      area: 'business',
      about: 'Ordering by article number.',
    },
    {
      name: 'business/agreed-prices',
      label: 'Agreed prices',
      area: 'business',
      about: 'Prices agreed for your company.',
    },
    {
      name: 'business/cost-centers',
      label: 'Cost centers',
      area: 'business',
      about: 'Where costs belong.',
    },
    {
      name: 'business/spending',
      label: 'Spending',
      area: 'business',
      about: 'Where the money of a company goes.',
      uses: ['business/cost-centers'],
    },
  ],
  pages: [
    {
      name: 'business/today/company-purchasing',
      label: 'Company purchasing',
      module: 'business/today',
      path: 'business/today',
      kind: 'landing',
    },
    {
      name: 'business/requisitions/purchase-requests',
      label: 'Purchase requests',
      module: 'business/requisitions',
      path: 'business/requisitions',
      kind: 'results',
    },
    {
      name: 'business/requisitions/purchase-request',
      label: 'Purchase request',
      module: 'business/requisitions',
      path: 'business/requisitions/purchase-request',
      about: 'requisitions',
      kind: 'details',
    },
    {
      name: 'business/requisitions/ask-to-buy-something',
      label: 'Ask to buy something',
      module: 'business/requisitions',
      path: 'business/requisitions/ask-to-buy-something',
      kind: 'checkout',
    },
    {
      name: 'business/approvals/requests-to-approve',
      label: 'Requests to approve',
      module: 'business/approvals',
      path: 'business/approvals',
      kind: 'results',
    },
    {
      name: 'business/approvals/approval-rules',
      label: 'Approval rules',
      module: 'business/approvals',
      path: 'business/approvals/approval-rules',
      kind: 'checkout',
    },
    {
      name: 'business/team-budgets/team-budgets',
      label: 'Team budgets',
      module: 'business/team-budgets',
      path: 'business/team-budgets',
      kind: 'results',
    },
    {
      name: 'business/team-budgets/team-budget',
      label: 'Team budget',
      module: 'business/team-budgets',
      path: 'business/team-budgets/team-budget',
      about: 'budgets',
      kind: 'details',
    },
    {
      name: 'business/team-budgets/set-a-team-budget',
      label: 'Set a team budget',
      module: 'business/team-budgets',
      path: 'business/team-budgets/set-a-team-budget',
      kind: 'checkout',
    },
    {
      name: 'business/order-lists/order-lists',
      label: 'Order lists',
      module: 'business/order-lists',
      path: 'business/order-lists',
      kind: 'results',
    },
    {
      name: 'business/order-lists/order-list',
      label: 'Order list',
      module: 'business/order-lists',
      path: 'business/order-lists/order-list',
      about: 'collections',
      kind: 'details',
    },
    {
      name: 'business/order-lists/edit-an-order-list',
      label: 'Edit an order list',
      module: 'business/order-lists',
      path: 'business/order-lists/edit-an-order-list',
      about: 'collections',
      kind: 'checkout',
    },
    {
      name: 'business/quick-order/quick-order',
      label: 'Quick order',
      module: 'business/quick-order',
      path: 'business/quick-order',
      kind: 'checkout',
    },
    {
      name: 'business/agreed-prices/agreed-prices',
      label: 'Agreed prices',
      module: 'business/agreed-prices',
      path: 'business/agreed-prices',
      kind: 'results',
    },
    {
      name: 'business/cost-centers/cost-centers',
      label: 'Cost centers',
      module: 'business/cost-centers',
      path: 'business/cost-centers',
      kind: 'results',
    },
    {
      name: 'business/cost-centers/edit-a-cost-center',
      label: 'Edit a cost center',
      module: 'business/cost-centers',
      path: 'business/cost-centers/edit-a-cost-center',
      kind: 'checkout',
    },
    {
      name: 'business/spending/spending-report',
      label: 'Spending report',
      module: 'business/spending',
      path: 'business/spending',
      kind: 'landing',
    },
  ],
  widgets: [
    {
      name: 'business/today/company-spending',
      label: 'Company spending',
      module: 'business/today',
      like: 'records/explorer/record-breakdown',
    },
    {
      name: 'business/requisitions/my-purchase-requests',
      label: 'My purchase requests',
      module: 'business/requisitions',
      like: 'records/explorer/record-list',
    },
    {
      name: 'business/approvals/requests-to-approve',
      label: 'Requests to approve',
      module: 'business/approvals',
      like: 'records/explorer/record-list',
    },
    {
      name: 'business/team-budgets/budget-left',
      label: 'Budget left',
      module: 'business/team-budgets',
      like: 'records/explorer/record-progress',
    },
    {
      name: 'business/order-lists/reorder-in-one-step',
      label: 'Reorder in one step',
      module: 'business/order-lists',
    },
    {
      name: 'business/quick-order/quick-order',
      label: 'Quick order',
      module: 'business/quick-order',
    },
    {
      name: 'business/agreed-prices/your-price',
      label: 'Your price',
      module: 'business/agreed-prices',
    },
    {
      name: 'business/spending/spending-by-team',
      label: 'Spending by team',
      module: 'business/spending',
      like: 'records/explorer/record-breakdown',
    },
  ],
  widgetSettings: {
    'business/order-lists/reorder-in-one-step': () =>
      import(
        '@marketplace/business/order-lists/widget-reorder-in-one-step'
      ).then((m) => m.reorderInOneStepSettings),
    'business/quick-order/quick-order': () =>
      import('@marketplace/business/quick-order/widget-quick-order').then(
        (m) => m.quickOrderSettings,
      ),
    'business/agreed-prices/your-price': () =>
      import('@marketplace/business/agreed-prices/widget-your-price').then(
        (m) => m.yourPriceSettings,
      ),
  },
};
