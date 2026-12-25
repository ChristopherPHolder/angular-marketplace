import type { WidgetPresets } from '@marketplace/core/widgets/util';

/** The widgets of this area that are a shared one with options of their own. */
export const presets: WidgetPresets = {
  'today/cash-position': {
    like: 'records/explorer/record-list',
    options: {
      kind: 'bank-transaction',
      title: 'Latest bank movements',
      empty: 'Nothing moved yet',
      as: 'rows',
      whenEmpty: 'say',
    },
  },
  'ledger/latest-entries': {
    like: 'records/explorer/record-list',
    options: {
      kind: 'ledger-entry',
      title: 'Latest entries',
      empty: 'Nothing is booked yet',
      as: 'table',
      link: 'finance/ledger/ledger-entry',
      whenEmpty: 'say',
    },
  },
  'accounts/account-balance': {
    like: 'records/explorer/record-list',
    options: {
      kind: 'ledger-account',
      title: 'Accounts',
      empty: 'There are no accounts',
      as: 'grid',
      link: 'finance/accounts/ledger-account',
      whenEmpty: 'say',
    },
  },
  'bank-matching/unmatched-payments': {
    like: 'records/explorer/record-list',
    options: {
      kind: 'bank-transaction',
      title: 'Payments to match',
      empty: 'Every payment is matched',
      as: 'rows',
      whenEmpty: 'say',
    },
  },
  'receivables/overdue-invoices': {
    like: 'records/explorer/record-list',
    options: {
      kind: 'invoice',
      title: 'Overdue invoices',
      empty: 'Nobody is late',
      as: 'table',
      sort: 'dueAt',
      filters: [{ name: 'status', value: 'overdue' }],
      link: 'finance/receivables/open-invoice',
      whenEmpty: 'say',
    },
  },
  'reminders/reminders-to-send': {
    like: 'records/explorer/record-list',
    options: {
      kind: 'invoice',
      title: 'Reminders to send',
      empty: 'Nobody needs a reminder',
      as: 'rows',
      sort: 'dueAt',
      filters: [{ name: 'status', value: 'overdue' }],
      whenEmpty: 'say',
    },
  },
  'payables/bills-due': {
    like: 'records/explorer/record-breakdown',
    options: {
      kind: 'invoice',
      title: 'Bills to pay',
      empty: 'There are no bills',
      by: 'status',
      sum: 'total',
      partLabel: 'State',
      valueLabel: 'Amount',
      shares: true,
      names: [
        { value: 'open', label: 'Not yet due' },
        { value: 'overdue', label: 'Overdue' },
        { value: 'draft', label: 'Still a draft' },
      ],
      count: 20,
      whenEmpty: 'say',
    },
  },
  'tax-returns/next-tax-return': {
    like: 'records/explorer/record-spotlight',
    options: {
      kind: 'document',
      title: 'Next tax return',
      empty: 'No report is waiting',
      linkLabel: 'All tax returns',
      page: 'finance/tax-returns',
      sort: 'endsAt',
      filters: [{ name: 'kind', value: 'report' }],
      whenEmpty: 'say',
    },
  },
  'budgets/budget-used': {
    like: 'records/explorer/record-list',
    options: {
      kind: 'budget',
      title: 'Budgets',
      empty: 'No budget is planned',
      as: 'rows',
      link: 'finance/budgets/budget',
      whenEmpty: 'say',
    },
  },
};
