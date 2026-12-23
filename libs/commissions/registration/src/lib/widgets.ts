// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '@marketplace/core/areas/util';

export const loads: WidgetLoads = {
  'home/earned-today': () =>
    import('@marketplace/commissions/home/widget-earned-today').then(
      (m) => m.EarnedTodayWidget,
    ),
  'home/effective-rate': () =>
    import('@marketplace/commissions/home/widget-effective-rate').then(
      (m) => m.EffectiveRateWidget,
    ),
  'home/disputes-open': () =>
    import('@marketplace/commissions/home/widget-disputes-open').then(
      (m) => m.DisputesOpenWidget,
    ),
  'schedules/unrated-categories': () =>
    import('@marketplace/commissions/schedules/widget-unrated-categories').then(
      (m) => m.UnratedCategoriesWidget,
    ),
  'schedules/upcoming-change': () =>
    import('@marketplace/commissions/schedules/widget-upcoming-change').then(
      (m) => m.UpcomingChangeWidget,
    ),
  'schedules/average-rate': () =>
    import('@marketplace/commissions/schedules/widget-average-rate').then(
      (m) => m.AverageRateWidget,
    ),
  'seller-plans/upgrades': () =>
    import('@marketplace/commissions/seller-plans/widget-upgrades').then(
      (m) => m.UpgradesWidget,
    ),
  'seller-plans/downgrade-risk': () =>
    import('@marketplace/commissions/seller-plans/widget-downgrade-risk').then(
      (m) => m.DowngradeRiskWidget,
    ),
  'seller-plans/plan-revenue': () =>
    import('@marketplace/commissions/seller-plans/widget-plan-revenue').then(
      (m) => m.PlanRevenueWidget,
    ),
  'listing-fees/fees-today': () =>
    import('@marketplace/commissions/listing-fees/widget-fees-today').then(
      (m) => m.FeesTodayWidget,
    ),
  'listing-fees/free-allowance': () =>
    import('@marketplace/commissions/listing-fees/widget-free-allowance').then(
      (m) => m.FreeAllowanceWidget,
    ),
  'listing-fees/unpaid-fees': () =>
    import('@marketplace/commissions/listing-fees/widget-unpaid-fees').then(
      (m) => m.UnpaidFeesWidget,
    ),
  'incentive-offers/cost-this-month': () =>
    import(
      '@marketplace/commissions/incentive-offers/widget-cost-this-month'
    ).then((m) => m.CostThisMonthWidget),
  'incentive-offers/expiring-waivers': () =>
    import(
      '@marketplace/commissions/incentive-offers/widget-expiring-waivers'
    ).then((m) => m.ExpiringWaiversWidget),
  'incentive-offers/activation': () =>
    import('@marketplace/commissions/incentive-offers/widget-activation').then(
      (m) => m.ActivationWidget,
    ),
  'seller-invoices/cycle-status': () =>
    import('@marketplace/commissions/seller-invoices/widget-cycle-status').then(
      (m) => m.CycleStatusWidget,
    ),
  'seller-invoices/unpaid-invoices': () =>
    import(
      '@marketplace/commissions/seller-invoices/widget-unpaid-invoices'
    ).then((m) => m.UnpaidInvoicesWidget),
  'seller-invoices/disputed-lines': () =>
    import(
      '@marketplace/commissions/seller-invoices/widget-disputed-lines'
    ).then((m) => m.DisputedLinesWidget),
  'payout-runs/next-payout': () =>
    import('@marketplace/commissions/payout-runs/widget-next-payout').then(
      (m) => m.NextPayoutWidget,
    ),
  'payout-runs/held-amount': () =>
    import('@marketplace/commissions/payout-runs/widget-held-amount').then(
      (m) => m.HeldAmountWidget,
    ),
  'payout-runs/failed-transfers': () =>
    import('@marketplace/commissions/payout-runs/widget-failed-transfers').then(
      (m) => m.FailedTransfersWidget,
    ),
  'reserves-holds/negative-balances': () =>
    import(
      '@marketplace/commissions/reserves-holds/widget-negative-balances'
    ).then((m) => m.NegativeBalancesWidget),
  'reserves-holds/release-queue': () =>
    import('@marketplace/commissions/reserves-holds/widget-release-queue').then(
      (m) => m.ReleaseQueueWidget,
    ),
  'reserves-holds/exposure': () =>
    import('@marketplace/commissions/reserves-holds/widget-exposure').then(
      (m) => m.ExposureWidget,
    ),
  'reconciliation/difference-today': () =>
    import(
      '@marketplace/commissions/reconciliation/widget-difference-today'
    ).then((m) => m.DifferenceTodayWidget),
  'reconciliation/unmatched-lines': () =>
    import(
      '@marketplace/commissions/reconciliation/widget-unmatched-lines'
    ).then((m) => m.UnmatchedLinesWidget),
  'reconciliation/last-file': () =>
    import('@marketplace/commissions/reconciliation/widget-last-file').then(
      (m) => m.LastFileWidget,
    ),
  'tax-collection/due-to-authorities': () =>
    import(
      '@marketplace/commissions/tax-collection/widget-due-to-authorities'
    ).then((m) => m.DueToAuthoritiesWidget),
  'tax-collection/missing-tax-ids': () =>
    import(
      '@marketplace/commissions/tax-collection/widget-missing-tax-ids'
    ).then((m) => m.MissingTaxIdsWidget),
  'tax-collection/next-filing': () =>
    import('@marketplace/commissions/tax-collection/widget-next-filing').then(
      (m) => m.NextFilingWidget,
    ),
  'negotiated-terms/terms-expiring': () =>
    import(
      '@marketplace/commissions/negotiated-terms/widget-terms-expiring'
    ).then((m) => m.TermsExpiringWidget),
  'negotiated-terms/rate-exceptions': () =>
    import(
      '@marketplace/commissions/negotiated-terms/widget-rate-exceptions'
    ).then((m) => m.RateExceptionsWidget),
  'negotiated-terms/approval-queue': () =>
    import(
      '@marketplace/commissions/negotiated-terms/widget-approval-queue'
    ).then((m) => m.ApprovalQueueWidget),
  'revenue-planning/forecast-gap': () =>
    import(
      '@marketplace/commissions/revenue-planning/widget-forecast-gap'
    ).then((m) => m.ForecastGapWidget),
  'revenue-planning/best-scenario': () =>
    import(
      '@marketplace/commissions/revenue-planning/widget-best-scenario'
    ).then((m) => m.BestScenarioWidget),
  'revenue-planning/driver-changes': () =>
    import(
      '@marketplace/commissions/revenue-planning/widget-driver-changes'
    ).then((m) => m.DriverChangesWidget),
};
