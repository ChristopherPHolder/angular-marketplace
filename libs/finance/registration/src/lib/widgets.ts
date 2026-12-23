// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '@marketplace/core/areas/util';

export const loads: WidgetLoads = {
  'today/cash-position': () =>
    import('@marketplace/finance/today/widget-cash-position').then(
      (m) => m.CashPositionWidget,
    ),
  'ledger/latest-entries': () =>
    import('@marketplace/finance/ledger/widget-latest-entries').then(
      (m) => m.LatestEntriesWidget,
    ),
  'accounts/account-balance': () =>
    import('@marketplace/finance/accounts/widget-account-balance').then(
      (m) => m.AccountBalanceWidget,
    ),
  'bank-matching/unmatched-payments': () =>
    import('@marketplace/finance/bank-matching/widget-unmatched-payments').then(
      (m) => m.UnmatchedPaymentsWidget,
    ),
  'receivables/overdue-invoices': () =>
    import('@marketplace/finance/receivables/widget-overdue-invoices').then(
      (m) => m.OverdueInvoicesWidget,
    ),
  'reminders/reminders-to-send': () =>
    import('@marketplace/finance/reminders/widget-reminders-to-send').then(
      (m) => m.RemindersToSendWidget,
    ),
  'payables/bills-due': () =>
    import('@marketplace/finance/payables/widget-bills-due').then(
      (m) => m.BillsDueWidget,
    ),
  'month-end/closing-progress': () =>
    import('@marketplace/finance/month-end/widget-closing-progress').then(
      (m) => m.ClosingProgressWidget,
    ),
  'tax-returns/next-tax-return': () =>
    import('@marketplace/finance/tax-returns/widget-next-tax-return').then(
      (m) => m.NextTaxReturnWidget,
    ),
  'budgets/budget-used': () =>
    import('@marketplace/finance/budgets/widget-budget-used').then(
      (m) => m.BudgetUsedWidget,
    ),
};
