// Written by `npm run libraries` from the plan. Changes are overwritten.
import { AreaRegistration, widgetsOf } from '@marketplace/core/areas/util';

export const financeArea: AreaRegistration = {
  path: 'finance',
  isForStaff: true,
  domains: [
    'today',
    'ledger',
    'accounts',
    'bank-matching',
    'receivables',
    'reminders',
    'payables',
    'month-end',
    'tax-returns',
    'budgets',
  ],
  load: () => import('./routes').then((m) => m.domains),
  widgets: widgetsOf(
    'finance',
    {
      today: ['cash-position'],
      ledger: ['latest-entries'],
      accounts: ['account-balance'],
      'bank-matching': ['unmatched-payments'],
      receivables: ['overdue-invoices'],
      reminders: ['reminders-to-send'],
      payables: ['bills-due'],
      'month-end': ['closing-progress'],
      'tax-returns': ['next-tax-return'],
      budgets: ['budget-used'],
    },
    () => import('./widgets').then((m) => m.loads),
  ),
  actions: [],
  loadBlocks: () => import('./blocks').then((m) => m.blocks),
};
