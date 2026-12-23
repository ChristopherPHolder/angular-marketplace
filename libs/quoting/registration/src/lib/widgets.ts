// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '@marketplace/core/areas/util';

export const loads: WidgetLoads = {
  'home/quotes-expiring': () =>
    import('@marketplace/quoting/home/widget-quotes-expiring').then(
      (m) => m.QuotesExpiringWidget,
    ),
  'home/my-quotes': () =>
    import('@marketplace/quoting/home/widget-my-quotes').then(
      (m) => m.MyQuotesWidget,
    ),
  'home/win-rate': () =>
    import('@marketplace/quoting/home/widget-win-rate').then(
      (m) => m.WinRateWidget,
    ),
  'configurator/configuration-check': () =>
    import('@marketplace/quoting/configurator/widget-configuration-check').then(
      (m) => m.ConfigurationCheckWidget,
    ),
  'configurator/popular-options': () =>
    import('@marketplace/quoting/configurator/widget-popular-options').then(
      (m) => m.PopularOptionsWidget,
    ),
  'configurator/broken-rules': () =>
    import('@marketplace/quoting/configurator/widget-broken-rules').then(
      (m) => m.BrokenRulesWidget,
    ),
  'templates/default-template': () =>
    import('@marketplace/quoting/templates/widget-default-template').then(
      (m) => m.DefaultTemplateWidget,
    ),
  'templates/outdated-clauses': () =>
    import('@marketplace/quoting/templates/widget-outdated-clauses').then(
      (m) => m.OutdatedClausesWidget,
    ),
  'templates/top-templates': () =>
    import('@marketplace/quoting/templates/widget-top-templates').then(
      (m) => m.TopTemplatesWidget,
    ),
  'negotiations/awaiting-our-reply': () =>
    import('@marketplace/quoting/negotiations/widget-awaiting-our-reply').then(
      (m) => m.AwaitingOurReplyWidget,
    ),
  'negotiations/discount-asked': () =>
    import('@marketplace/quoting/negotiations/widget-discount-asked').then(
      (m) => m.DiscountAskedWidget,
    ),
  'negotiations/deal-temperature': () =>
    import('@marketplace/quoting/negotiations/widget-deal-temperature').then(
      (m) => m.DealTemperatureWidget,
    ),
  'deal-desk/deals-waiting': () =>
    import('@marketplace/quoting/deal-desk/widget-deals-waiting').then(
      (m) => m.DealsWaitingWidget,
    ),
  'deal-desk/approval-time': () =>
    import('@marketplace/quoting/deal-desk/widget-approval-time').then(
      (m) => m.ApprovalTimeWidget,
    ),
  'deal-desk/largest-deals': () =>
    import('@marketplace/quoting/deal-desk/widget-largest-deals').then(
      (m) => m.LargestDealsWidget,
    ),
  'bundles/best-bundle': () =>
    import('@marketplace/quoting/bundles/widget-best-bundle').then(
      (m) => m.BestBundleWidget,
    ),
  'bundles/bundle-savings': () =>
    import('@marketplace/quoting/bundles/widget-bundle-savings').then(
      (m) => m.BundleSavingsWidget,
    ),
  'bundles/missing-stock': () =>
    import('@marketplace/quoting/bundles/widget-missing-stock').then(
      (m) => m.MissingStockWidget,
    ),
  'opportunities/closing-this-month': () =>
    import('@marketplace/quoting/opportunities/widget-closing-this-month').then(
      (m) => m.ClosingThisMonthWidget,
    ),
  'opportunities/stalled-opportunities': () =>
    import(
      '@marketplace/quoting/opportunities/widget-stalled-opportunities'
    ).then((m) => m.StalledOpportunitiesWidget),
  'opportunities/forecast-value': () =>
    import('@marketplace/quoting/opportunities/widget-forecast-value').then(
      (m) => m.ForecastValueWidget,
    ),
  'territories/my-territory': () =>
    import('@marketplace/quoting/territories/widget-my-territory').then(
      (m) => m.MyTerritoryWidget,
    ),
  'territories/coverage-gaps': () =>
    import('@marketplace/quoting/territories/widget-coverage-gaps').then(
      (m) => m.CoverageGapsWidget,
    ),
  'territories/account-count': () =>
    import('@marketplace/quoting/territories/widget-account-count').then(
      (m) => m.AccountCountWidget,
    ),
  'quotas/my-attainment': () =>
    import('@marketplace/quoting/quotas/widget-my-attainment').then(
      (m) => m.MyAttainmentWidget,
    ),
  'quotas/team-leaders': () =>
    import('@marketplace/quoting/quotas/widget-team-leaders').then(
      (m) => m.TeamLeadersWidget,
    ),
  'quotas/days-remaining': () =>
    import('@marketplace/quoting/quotas/widget-days-remaining').then(
      (m) => m.DaysRemainingWidget,
    ),
  'incentives/earned-so-far': () =>
    import('@marketplace/quoting/incentives/widget-earned-so-far').then(
      (m) => m.EarnedSoFarWidget,
    ),
  'incentives/next-threshold': () =>
    import('@marketplace/quoting/incentives/widget-next-threshold').then(
      (m) => m.NextThresholdWidget,
    ),
  'incentives/open-disputes': () =>
    import('@marketplace/quoting/incentives/widget-open-disputes').then(
      (m) => m.OpenDisputesWidget,
    ),
  'renewals/renewals-at-risk': () =>
    import('@marketplace/quoting/renewals/widget-renewals-at-risk').then(
      (m) => m.RenewalsAtRiskWidget,
    ),
  'renewals/renewal-value': () =>
    import('@marketplace/quoting/renewals/widget-renewal-value').then(
      (m) => m.RenewalValueWidget,
    ),
  'renewals/owner-workload': () =>
    import('@marketplace/quoting/renewals/widget-owner-workload').then(
      (m) => m.OwnerWorkloadWidget,
    ),
  'order-conversion/ready-to-convert': () =>
    import(
      '@marketplace/quoting/order-conversion/widget-ready-to-convert'
    ).then((m) => m.ReadyToConvertWidget),
  'order-conversion/blocked-conversions': () =>
    import(
      '@marketplace/quoting/order-conversion/widget-blocked-conversions'
    ).then((m) => m.BlockedConversionsWidget),
  'order-conversion/converted-today': () =>
    import('@marketplace/quoting/order-conversion/widget-converted-today').then(
      (m) => m.ConvertedTodayWidget,
    ),
};
