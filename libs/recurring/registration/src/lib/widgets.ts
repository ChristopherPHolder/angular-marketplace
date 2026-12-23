// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '@marketplace/core/areas/util';

export const loads: WidgetLoads = {
  'home/recurring-revenue': () =>
    import('@marketplace/recurring/home/widget-recurring-revenue').then(
      (m) => m.RecurringRevenueWidget,
    ),
  'home/new-this-week': () =>
    import('@marketplace/recurring/home/widget-new-this-week').then(
      (m) => m.NewThisWeekWidget,
    ),
  'home/churn-today': () =>
    import('@marketplace/recurring/home/widget-churn-today').then(
      (m) => m.ChurnTodayWidget,
    ),
  'plans/popular-plan': () =>
    import('@marketplace/recurring/plans/widget-popular-plan').then(
      (m) => m.PopularPlanWidget,
    ),
  'plans/trial-conversion': () =>
    import('@marketplace/recurring/plans/widget-trial-conversion').then(
      (m) => m.TrialConversionWidget,
    ),
  'plans/plan-margin': () =>
    import('@marketplace/recurring/plans/widget-plan-margin').then(
      (m) => m.PlanMarginWidget,
    ),
  'usage/usage-spikes': () =>
    import('@marketplace/recurring/usage/widget-usage-spikes').then(
      (m) => m.UsageSpikesWidget,
    ),
  'usage/unbilled-usage': () =>
    import('@marketplace/recurring/usage/widget-unbilled-usage').then(
      (m) => m.UnbilledUsageWidget,
    ),
  'usage/meter-status': () =>
    import('@marketplace/recurring/usage/widget-meter-status').then(
      (m) => m.MeterStatusWidget,
    ),
  'billing-runs/next-run': () =>
    import('@marketplace/recurring/billing-runs/widget-next-run').then(
      (m) => m.NextRunWidget,
    ),
  'billing-runs/invoices-held': () =>
    import('@marketplace/recurring/billing-runs/widget-invoices-held').then(
      (m) => m.InvoicesHeldWidget,
    ),
  'billing-runs/run-duration': () =>
    import('@marketplace/recurring/billing-runs/widget-run-duration').then(
      (m) => m.RunDurationWidget,
    ),
  'dunning/at-risk-revenue': () =>
    import('@marketplace/recurring/dunning/widget-at-risk-revenue').then(
      (m) => m.AtRiskRevenueWidget,
    ),
  'dunning/retry-queue': () =>
    import('@marketplace/recurring/dunning/widget-retry-queue').then(
      (m) => m.RetryQueueWidget,
    ),
  'dunning/expiring-cards': () =>
    import('@marketplace/recurring/dunning/widget-expiring-cards').then(
      (m) => m.ExpiringCardsWidget,
    ),
  'delivery-schedules/next-boxes': () =>
    import('@marketplace/recurring/delivery-schedules/widget-next-boxes').then(
      (m) => m.NextBoxesWidget,
    ),
  'delivery-schedules/packing-demand': () =>
    import(
      '@marketplace/recurring/delivery-schedules/widget-packing-demand'
    ).then((m) => m.PackingDemandWidget),
  'delivery-schedules/paused-schedules': () =>
    import(
      '@marketplace/recurring/delivery-schedules/widget-paused-schedules'
    ).then((m) => m.PausedSchedulesWidget),
  'boxes/this-month-s-box': () =>
    import('@marketplace/recurring/boxes/widget-this-month-s-box').then(
      (m) => m.ThisMonthSBoxWidget,
    ),
  'boxes/swap-deadline': () =>
    import('@marketplace/recurring/boxes/widget-swap-deadline').then(
      (m) => m.SwapDeadlineWidget,
    ),
  'boxes/stock-for-boxes': () =>
    import('@marketplace/recurring/boxes/widget-stock-for-boxes').then(
      (m) => m.StockForBoxesWidget,
    ),
  'retention/save-rate': () =>
    import('@marketplace/recurring/retention/widget-save-rate').then(
      (m) => m.SaveRateWidget,
    ),
  'retention/cancel-reasons': () =>
    import('@marketplace/recurring/retention/widget-cancel-reasons').then(
      (m) => m.CancelReasonsWidget,
    ),
  'retention/offers-running': () =>
    import('@marketplace/recurring/retention/widget-offers-running').then(
      (m) => m.OffersRunningWidget,
    ),
  'entitlements/seats-in-use': () =>
    import('@marketplace/recurring/entitlements/widget-seats-in-use').then(
      (m) => m.SeatsInUseWidget,
    ),
  'entitlements/expiring-access': () =>
    import('@marketplace/recurring/entitlements/widget-expiring-access').then(
      (m) => m.ExpiringAccessWidget,
    ),
  'entitlements/over-used': () =>
    import('@marketplace/recurring/entitlements/widget-over-used').then(
      (m) => m.OverUsedWidget,
    ),
  'trials/trials-ending': () =>
    import('@marketplace/recurring/trials/widget-trials-ending').then(
      (m) => m.TrialsEndingWidget,
    ),
  'trials/activation-rate': () =>
    import('@marketplace/recurring/trials/widget-activation-rate').then(
      (m) => m.ActivationRateWidget,
    ),
  'trials/extension-requests': () =>
    import('@marketplace/recurring/trials/widget-extension-requests').then(
      (m) => m.ExtensionRequestsWidget,
    ),
  'memberships/member-count': () =>
    import('@marketplace/recurring/memberships/widget-member-count').then(
      (m) => m.MemberCountWidget,
    ),
  'memberships/benefit-use': () =>
    import('@marketplace/recurring/memberships/widget-benefit-use').then(
      (m) => m.BenefitUseWidget,
    ),
  'memberships/renewals-due': () =>
    import('@marketplace/recurring/memberships/widget-renewals-due').then(
      (m) => m.RenewalsDueWidget,
    ),
  'revenue-schedules/recognised-this-month': () =>
    import(
      '@marketplace/recurring/revenue-schedules/widget-recognised-this-month'
    ).then((m) => m.RecognisedThisMonthWidget),
  'revenue-schedules/deferred-balance': () =>
    import(
      '@marketplace/recurring/revenue-schedules/widget-deferred-balance'
    ).then((m) => m.DeferredBalanceWidget),
  'revenue-schedules/unposted-lines': () =>
    import(
      '@marketplace/recurring/revenue-schedules/widget-unposted-lines'
    ).then((m) => m.UnpostedLinesWidget),
};
