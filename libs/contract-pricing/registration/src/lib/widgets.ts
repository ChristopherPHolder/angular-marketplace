// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '@marketplace/core/areas/util';
import { preset } from '@marketplace/core/widgets/util';

export const loads: WidgetLoads = {
  'home/lists-going-live': () =>
    import('@marketplace/contract-pricing/home/widget-lists-going-live').then(
      (m) => m.ListsGoingLiveWidget,
    ),
  'home/margin-warnings': () =>
    import('@marketplace/contract-pricing/home/widget-margin-warnings').then(
      (m) => m.MarginWarningsWidget,
    ),
  'home/price-list-reach': preset('records/explorer/record-breakdown', {
    kind: 'price-list',
    title: 'Price lists by state',
    empty: 'There are no price lists',
    by: 'status',
    partLabel: 'State',
    valueLabel: 'Lists',
    whenEmpty: 'say',
  }),
  'tiers/next-tier': () =>
    import('@marketplace/contract-pricing/tiers/widget-next-tier').then(
      (m) => m.NextTierWidget,
    ),
  'tiers/tier-revenue': preset('records/explorer/record-breakdown', {
    kind: 'item',
    title: 'Items by kind',
    empty: 'There are no items',
    by: 'kind',
    partLabel: 'Kind',
    valueLabel: 'Items',
    whenEmpty: 'say',
  }),
  'tiers/unused-tiers': preset('records/explorer/record-list', {
    kind: 'price-list',
    title: 'Lists nobody uses',
    empty: 'Every list is in use',
    as: 'rows',
    sort: 'name',
    filters: [{ name: 'status', value: 'draft' }],
    link: 'contract-pricing/tiers/tier-table',
    whenEmpty: 'say',
  }),
  'customer-prices/prices-expiring': preset('records/explorer/record-list', {
    kind: 'price-list',
    title: 'Prices that run out',
    empty: 'No agreed price runs out',
    as: 'table',
    sort: 'validUntil',
    filters: [{ name: 'status', value: 'active' }],
    link: 'contract-pricing/customer-prices/customer-price-sheet',
    whenEmpty: 'say',
  }),
  'customer-prices/below-floor': preset('records/explorer/record-list', {
    kind: 'price-list',
    title: 'Deepest discounts',
    empty: 'No list gives a discount',
    as: 'rows',
    count: 4,
    sort: '-discount',
    filters: [{ name: 'status', value: 'active' }],
    link: 'contract-pricing/customer-prices/customer-price-sheet',
    whenEmpty: 'say',
  }),
  'customer-prices/recent-overrides': () =>
    import(
      '@marketplace/contract-pricing/customer-prices/widget-recent-overrides'
    ).then((m) => m.RecentOverridesWidget),
  'catalogs/catalog-preview': preset('records/explorer/record-list', {
    kind: 'catalog',
    title: 'Catalogs for customers',
    empty: 'No catalog is published',
    as: 'grid',
    count: 6,
    sort: '-updatedAt',
    filters: [{ name: 'status', value: 'published' }],
    link: 'contract-pricing/catalogs/assigned-catalog',
    whenEmpty: 'say',
  }),
  'catalogs/accounts-without-catalog': preset('records/explorer/record-list', {
    kind: 'company',
    title: 'Accounts to equip',
    empty: 'Every account has a catalog',
    as: 'rows',
    sort: 'name',
    filters: [{ name: 'status', value: 'prospect' }],
    whenEmpty: 'say',
  }),
  'catalogs/new-items': preset('records/explorer/record-list', {
    kind: 'catalog',
    title: 'Catalog drafts',
    empty: 'No draft is open',
    as: 'rows',
    sort: '-updatedAt',
    filters: [{ name: 'status', value: 'draft' }],
    link: 'contract-pricing/catalogs/assigned-catalog',
    whenEmpty: 'say',
  }),
  'discount-agreements/agreements-ending': preset(
    'records/explorer/record-list',
    {
      kind: 'contract',
      title: 'Agreements that end',
      empty: 'No agreement ends soon',
      as: 'rows',
      sort: 'endsAt',
      filters: [{ name: 'status', value: 'signed' }],
      link: 'contract-pricing/discount-agreements/discount-agreement',
      whenEmpty: 'say',
    },
  ),
  'discount-agreements/discount-earned': preset(
    'records/explorer/record-breakdown',
    {
      kind: 'promotion',
      title: 'Discounts by kind',
      empty: 'No discount is running',
      by: 'kind',
      partLabel: 'Kind',
      valueLabel: 'Discounts',
      whenEmpty: 'say',
    },
  ),
  'discount-agreements/pending-amendments': preset(
    'records/explorer/record-list',
    {
      kind: 'contract',
      title: 'Changes to sign',
      empty: 'No amendment waits',
      as: 'table',
      sort: 'startsAt',
      filters: [{ name: 'status', value: 'review' }],
      link: 'contract-pricing/discount-agreements/discount-agreement',
      whenEmpty: 'say',
    },
  ),
  'rebates/rebate-progress': () =>
    import('@marketplace/contract-pricing/rebates/widget-rebate-progress').then(
      (m) => m.RebateProgressWidget,
    ),
  'rebates/accrued-total': preset('records/explorer/record-breakdown', {
    kind: 'payout',
    title: 'Rebates by state',
    empty: 'No rebate was paid yet',
    by: 'status',
    sum: 'amount',
    partLabel: 'State',
    valueLabel: 'Amount',
    whenEmpty: 'say',
  }),
  'rebates/due-settlements': () =>
    import('@marketplace/contract-pricing/rebates/widget-due-settlements').then(
      (m) => m.DueSettlementsWidget,
    ),
  'price-floors/blocked-quotes': preset('records/explorer/record-list', {
    kind: 'business-rule',
    title: 'Rules that block',
    empty: 'No rule blocks anything',
    as: 'table',
    sort: 'priority',
    filters: [{ name: 'status', value: 'live' }],
    link: 'contract-pricing/price-floors/price-floor',
    whenEmpty: 'say',
  }),
  'price-floors/exceptions-waiting': preset('records/explorer/record-list', {
    kind: 'business-rule',
    title: 'Exceptions in test',
    empty: 'No exception waits',
    as: 'rows',
    sort: 'priority',
    filters: [{ name: 'status', value: 'testing' }],
    link: 'contract-pricing/price-floors/price-floor',
    whenEmpty: 'say',
  }),
  'price-floors/floor-coverage': () =>
    import(
      '@marketplace/contract-pricing/price-floors/widget-floor-coverage'
    ).then((m) => m.FloorCoverageWidget),
  'price-changes/changes-this-week': preset('records/explorer/record-list', {
    kind: 'task',
    title: 'Price changes to do',
    empty: 'No change is planned',
    as: 'rows',
    sort: 'dueAt',
    filters: [{ name: 'status', value: 'open' }],
    whenEmpty: 'say',
  }),
  'price-changes/affected-accounts': () =>
    import(
      '@marketplace/contract-pricing/price-changes/widget-affected-accounts'
    ).then((m) => m.AffectedAccountsWidget),
  'price-changes/rollback-ready': () =>
    import(
      '@marketplace/contract-pricing/price-changes/widget-rollback-ready'
    ).then((m) => m.RollbackReadyWidget),
  'currencies/rate-movement': () =>
    import(
      '@marketplace/contract-pricing/currencies/widget-rate-movement'
    ).then((m) => m.RateMovementWidget),
  'currencies/unpriced-currencies': preset('records/explorer/record-list', {
    kind: 'price-list',
    title: 'Lists without a market',
    empty: 'Every list is priced',
    as: 'rows',
    count: 4,
    sort: 'name',
    filters: [{ name: 'status', value: 'draft' }],
    link: 'contract-pricing/currencies/currency-price-book',
    whenEmpty: 'say',
  }),
  'currencies/next-refresh': preset('records/explorer/record-list', {
    kind: 'market',
    title: 'Markets and currencies',
    empty: 'No market is live',
    as: 'table',
    sort: 'name',
    filters: [{ name: 'status', value: 'live' }],
    whenEmpty: 'say',
  }),
  'cost-inputs/margin-at-risk': () =>
    import(
      '@marketplace/contract-pricing/cost-inputs/widget-margin-at-risk'
    ).then((m) => m.MarginAtRiskWidget),
  'cost-inputs/stale-costs': preset('records/explorer/record-list', {
    kind: 'supplier-price',
    title: 'Costs to confirm',
    empty: 'All costs are fresh',
    as: 'table',
    sort: 'updatedAt',
    filters: [{ name: 'status', value: 'agreed' }],
    link: 'contract-pricing/cost-inputs/cost-record',
    whenEmpty: 'say',
  }),
  'cost-inputs/largest-increases': preset('records/explorer/record-list', {
    kind: 'supplier-price',
    title: 'Offers from suppliers',
    empty: 'No new price was offered',
    as: 'rows',
    sort: '-updatedAt',
    filters: [{ name: 'status', value: 'offered' }],
    link: 'contract-pricing/cost-inputs/cost-record',
    whenEmpty: 'say',
  }),
  'competitor-watch/cheaper-elsewhere': () =>
    import(
      '@marketplace/contract-pricing/competitor-watch/widget-cheaper-elsewhere'
    ).then((m) => m.CheaperElsewhereWidget),
  'competitor-watch/position-shift': () =>
    import(
      '@marketplace/contract-pricing/competitor-watch/widget-position-shift'
    ).then((m) => m.PositionShiftWidget),
  'competitor-watch/watch-coverage': () =>
    import(
      '@marketplace/contract-pricing/competitor-watch/widget-watch-coverage'
    ).then((m) => m.WatchCoverageWidget),
  'promotion-budgets/budget-remaining': () =>
    import(
      '@marketplace/contract-pricing/promotion-budgets/widget-budget-remaining'
    ).then((m) => m.BudgetRemainingWidget),
  'promotion-budgets/overspend-risk': preset('records/explorer/record-list', {
    kind: 'budget',
    title: 'At risk of overspending',
    empty: 'No budget is at risk',
    as: 'rows',
    count: 4,
    sort: '-spent',
    filters: [{ name: 'status', value: 'active' }],
    link: 'contract-pricing/promotion-budgets/promotion-budget',
    whenEmpty: 'say',
  }),
  'promotion-budgets/campaign-split': preset(
    'records/explorer/record-breakdown',
    {
      kind: 'promotion',
      title: 'Campaigns by state',
      empty: 'No campaign is planned',
      by: 'status',
      partLabel: 'State',
      valueLabel: 'Campaigns',
      whenEmpty: 'say',
    },
  ),
};
