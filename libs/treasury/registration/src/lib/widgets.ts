// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '@marketplace/core/areas/util';

export const loads: WidgetLoads = {
  'home/cash-today': () =>
    import('@marketplace/treasury/home/widget-cash-today').then(
      (m) => m.CashTodayWidget,
    ),
  'home/low-balances': () =>
    import('@marketplace/treasury/home/widget-low-balances').then(
      (m) => m.LowBalancesWidget,
    ),
  'home/pending-moves': () =>
    import('@marketplace/treasury/home/widget-pending-moves').then(
      (m) => m.PendingMovesWidget,
    ),
  'cash-forecast/next-shortfall': () =>
    import('@marketplace/treasury/cash-forecast/widget-next-shortfall').then(
      (m) => m.NextShortfallWidget,
    ),
  'cash-forecast/inflows': () =>
    import('@marketplace/treasury/cash-forecast/widget-inflows').then(
      (m) => m.InflowsWidget,
    ),
  'cash-forecast/outflows': () =>
    import('@marketplace/treasury/cash-forecast/widget-outflows').then(
      (m) => m.OutflowsWidget,
    ),
  'payment-approvals/awaiting-two-signatures': () =>
    import(
      '@marketplace/treasury/payment-approvals/widget-awaiting-two-signatures'
    ).then((m) => m.AwaitingTwoSignaturesWidget),
  'payment-approvals/cut-off-time': () =>
    import('@marketplace/treasury/payment-approvals/widget-cut-off-time').then(
      (m) => m.CutOffTimeWidget,
    ),
  'payment-approvals/batch-total': () =>
    import('@marketplace/treasury/payment-approvals/widget-batch-total').then(
      (m) => m.BatchTotalWidget,
    ),
  'credit-risk/watch-list': () =>
    import('@marketplace/treasury/credit-risk/widget-watch-list').then(
      (m) => m.WatchListWidget,
    ),
  'credit-risk/overdue-exposure': () =>
    import('@marketplace/treasury/credit-risk/widget-overdue-exposure').then(
      (m) => m.OverdueExposureWidget,
    ),
  'credit-risk/reviews-due': () =>
    import('@marketplace/treasury/credit-risk/widget-reviews-due').then(
      (m) => m.ReviewsDueWidget,
    ),
  'collections-agency/promises-due': () =>
    import('@marketplace/treasury/collections-agency/widget-promises-due').then(
      (m) => m.PromisesDueWidget,
    ),
  'collections-agency/recovered': () =>
    import('@marketplace/treasury/collections-agency/widget-recovered').then(
      (m) => m.RecoveredWidget,
    ),
  'collections-agency/write-offs': () =>
    import('@marketplace/treasury/collections-agency/widget-write-offs').then(
      (m) => m.WriteOffsWidget,
    ),
  'chargebacks/respond-by': () =>
    import('@marketplace/treasury/chargebacks/widget-respond-by').then(
      (m) => m.RespondByWidget,
    ),
  'chargebacks/at-risk-amount': () =>
    import('@marketplace/treasury/chargebacks/widget-at-risk-amount').then(
      (m) => m.AtRiskAmountWidget,
    ),
  'chargebacks/ratio-alert': () =>
    import('@marketplace/treasury/chargebacks/widget-ratio-alert').then(
      (m) => m.RatioAlertWidget,
    ),
  'payment-providers/cheapest-route': () =>
    import(
      '@marketplace/treasury/payment-providers/widget-cheapest-route'
    ).then((m) => m.CheapestRouteWidget),
  'payment-providers/decline-rate': () =>
    import('@marketplace/treasury/payment-providers/widget-decline-rate').then(
      (m) => m.DeclineRateWidget,
    ),
  'payment-providers/outages': () =>
    import('@marketplace/treasury/payment-providers/widget-outages').then(
      (m) => m.OutagesWidget,
    ),
  'loans/headroom': () =>
    import('@marketplace/treasury/loans/widget-headroom').then(
      (m) => m.HeadroomWidget,
    ),
  'loans/next-interest': () =>
    import('@marketplace/treasury/loans/widget-next-interest').then(
      (m) => m.NextInterestWidget,
    ),
  'loans/covenants': () =>
    import('@marketplace/treasury/loans/widget-covenants').then(
      (m) => m.CovenantsWidget,
    ),
  'guarantees/expiring': () =>
    import('@marketplace/treasury/guarantees/widget-expiring').then(
      (m) => m.ExpiringWidget,
    ),
  'guarantees/committed-amount': () =>
    import('@marketplace/treasury/guarantees/widget-committed-amount').then(
      (m) => m.CommittedAmountWidget,
    ),
  'guarantees/claims': () =>
    import('@marketplace/treasury/guarantees/widget-claims').then(
      (m) => m.ClaimsWidget,
    ),
  'currency-conversion/best-rate-today': () =>
    import(
      '@marketplace/treasury/currency-conversion/widget-best-rate-today'
    ).then((m) => m.BestRateTodayWidget),
  'currency-conversion/spread-paid': () =>
    import('@marketplace/treasury/currency-conversion/widget-spread-paid').then(
      (m) => m.SpreadPaidWidget,
    ),
  'currency-conversion/scheduled': () =>
    import('@marketplace/treasury/currency-conversion/widget-scheduled').then(
      (m) => m.ScheduledWidget,
    ),
  'fraud-payments/held-payments': () =>
    import('@marketplace/treasury/fraud-payments/widget-held-payments').then(
      (m) => m.HeldPaymentsWidget,
    ),
  'fraud-payments/false-declines': () =>
    import('@marketplace/treasury/fraud-payments/widget-false-declines').then(
      (m) => m.FalseDeclinesWidget,
    ),
  'fraud-payments/loss-rate': () =>
    import('@marketplace/treasury/fraud-payments/widget-loss-rate').then(
      (m) => m.LossRateWidget,
    ),
  'period-close/days-to-close': () =>
    import('@marketplace/treasury/period-close/widget-days-to-close').then(
      (m) => m.DaysToCloseWidget,
    ),
  'period-close/blockers': () =>
    import('@marketplace/treasury/period-close/widget-blockers').then(
      (m) => m.BlockersWidget,
    ),
  'period-close/my-tasks': () =>
    import('@marketplace/treasury/period-close/widget-my-tasks').then(
      (m) => m.MyTasksWidget,
    ),
};
