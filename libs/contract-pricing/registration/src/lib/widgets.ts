// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '@marketplace/core/areas/util';

export const loads: WidgetLoads = {
  'home/lists-going-live': () =>
    import('@marketplace/contract-pricing/home/widget-lists-going-live').then(
      (m) => m.ListsGoingLiveWidget,
    ),
  'home/margin-warnings': () =>
    import('@marketplace/contract-pricing/home/widget-margin-warnings').then(
      (m) => m.MarginWarningsWidget,
    ),
  'home/price-list-reach': () =>
    import('@marketplace/contract-pricing/home/widget-price-list-reach').then(
      (m) => m.PriceListReachWidget,
    ),
  'tiers/next-tier': () =>
    import('@marketplace/contract-pricing/tiers/widget-next-tier').then(
      (m) => m.NextTierWidget,
    ),
  'tiers/tier-revenue': () =>
    import('@marketplace/contract-pricing/tiers/widget-tier-revenue').then(
      (m) => m.TierRevenueWidget,
    ),
  'tiers/unused-tiers': () =>
    import('@marketplace/contract-pricing/tiers/widget-unused-tiers').then(
      (m) => m.UnusedTiersWidget,
    ),
  'customer-prices/prices-expiring': () =>
    import(
      '@marketplace/contract-pricing/customer-prices/widget-prices-expiring'
    ).then((m) => m.PricesExpiringWidget),
  'customer-prices/below-floor': () =>
    import(
      '@marketplace/contract-pricing/customer-prices/widget-below-floor'
    ).then((m) => m.BelowFloorWidget),
  'customer-prices/recent-overrides': () =>
    import(
      '@marketplace/contract-pricing/customer-prices/widget-recent-overrides'
    ).then((m) => m.RecentOverridesWidget),
  'catalogs/catalog-preview': () =>
    import(
      '@marketplace/contract-pricing/catalogs/widget-catalog-preview'
    ).then((m) => m.CatalogPreviewWidget),
  'catalogs/accounts-without-catalog': () =>
    import(
      '@marketplace/contract-pricing/catalogs/widget-accounts-without-catalog'
    ).then((m) => m.AccountsWithoutCatalogWidget),
  'catalogs/new-items': () =>
    import('@marketplace/contract-pricing/catalogs/widget-new-items').then(
      (m) => m.NewItemsWidget,
    ),
  'discount-agreements/agreements-ending': () =>
    import(
      '@marketplace/contract-pricing/discount-agreements/widget-agreements-ending'
    ).then((m) => m.AgreementsEndingWidget),
  'discount-agreements/discount-earned': () =>
    import(
      '@marketplace/contract-pricing/discount-agreements/widget-discount-earned'
    ).then((m) => m.DiscountEarnedWidget),
  'discount-agreements/pending-amendments': () =>
    import(
      '@marketplace/contract-pricing/discount-agreements/widget-pending-amendments'
    ).then((m) => m.PendingAmendmentsWidget),
  'rebates/rebate-progress': () =>
    import('@marketplace/contract-pricing/rebates/widget-rebate-progress').then(
      (m) => m.RebateProgressWidget,
    ),
  'rebates/accrued-total': () =>
    import('@marketplace/contract-pricing/rebates/widget-accrued-total').then(
      (m) => m.AccruedTotalWidget,
    ),
  'rebates/due-settlements': () =>
    import('@marketplace/contract-pricing/rebates/widget-due-settlements').then(
      (m) => m.DueSettlementsWidget,
    ),
  'price-floors/blocked-quotes': () =>
    import(
      '@marketplace/contract-pricing/price-floors/widget-blocked-quotes'
    ).then((m) => m.BlockedQuotesWidget),
  'price-floors/exceptions-waiting': () =>
    import(
      '@marketplace/contract-pricing/price-floors/widget-exceptions-waiting'
    ).then((m) => m.ExceptionsWaitingWidget),
  'price-floors/floor-coverage': () =>
    import(
      '@marketplace/contract-pricing/price-floors/widget-floor-coverage'
    ).then((m) => m.FloorCoverageWidget),
  'price-changes/changes-this-week': () =>
    import(
      '@marketplace/contract-pricing/price-changes/widget-changes-this-week'
    ).then((m) => m.ChangesThisWeekWidget),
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
  'currencies/unpriced-currencies': () =>
    import(
      '@marketplace/contract-pricing/currencies/widget-unpriced-currencies'
    ).then((m) => m.UnpricedCurrenciesWidget),
  'currencies/next-refresh': () =>
    import('@marketplace/contract-pricing/currencies/widget-next-refresh').then(
      (m) => m.NextRefreshWidget,
    ),
  'cost-inputs/margin-at-risk': () =>
    import(
      '@marketplace/contract-pricing/cost-inputs/widget-margin-at-risk'
    ).then((m) => m.MarginAtRiskWidget),
  'cost-inputs/stale-costs': () =>
    import('@marketplace/contract-pricing/cost-inputs/widget-stale-costs').then(
      (m) => m.StaleCostsWidget,
    ),
  'cost-inputs/largest-increases': () =>
    import(
      '@marketplace/contract-pricing/cost-inputs/widget-largest-increases'
    ).then((m) => m.LargestIncreasesWidget),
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
  'promotion-budgets/overspend-risk': () =>
    import(
      '@marketplace/contract-pricing/promotion-budgets/widget-overspend-risk'
    ).then((m) => m.OverspendRiskWidget),
  'promotion-budgets/campaign-split': () =>
    import(
      '@marketplace/contract-pricing/promotion-budgets/widget-campaign-split'
    ).then((m) => m.CampaignSplitWidget),
};
