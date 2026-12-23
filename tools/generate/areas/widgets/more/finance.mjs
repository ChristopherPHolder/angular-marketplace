/** What the widgets of finance show: money in the bank, what is overdue, what is left of a budget. */
import { collection } from '../../families/collection.mjs';
import { ranking } from '../../families/numbers.mjs';
import { progress, spotlight } from '../../families/telling.mjs';
import { only, tally } from '../own/company.mjs';

export default {
  'today/cash-position': collection({
    entity: 'bank-transaction',
    doc: 'What moved on the bank accounts last.',
    title: 'Latest bank movements',
    empty: 'Nothing moved yet',
    as: 'compact rows',
  }),
  'ledger/latest-entries': collection({
    entity: 'ledger-entry',
    doc: 'What was booked last.',
    title: 'Latest entries',
    empty: 'Nothing is booked yet',
    as: 'table',
  }),
  'accounts/account-balance': collection({
    entity: 'ledger-account',
    doc: 'The accounts of the ledger.',
    title: 'Accounts',
    empty: 'There are no accounts',
    as: 'cards',
  }),
  'bank-matching/unmatched-payments': collection({
    entity: 'bank-transaction',
    doc: 'Money that waits to be matched with a bill.',
    title: 'Payments to match',
    empty: 'Every payment is matched',
    as: 'detailed rows',
  }),
  'receivables/overdue-invoices': only(
    { status: 'overdue' },
    {
      entity: 'invoice',
      doc: 'Bills that should have been paid.',
      title: 'Overdue invoices',
      empty: 'Nobody is late',
      sort: 'dueAt',
      as: 'table',
    },
  ),
  'reminders/reminders-to-send': only(
    { status: 'overdue' },
    {
      entity: 'invoice',
      doc: 'Who to remind, the longest overdue first.',
      title: 'Reminders to send',
      empty: 'Nobody needs a reminder',
      sort: 'dueAt',
      as: 'compact rows',
    },
  ),
  'payables/bills-due': ranking(
    tally({
      entity: 'invoice',
      by: 'status',
      sum: 'total',
      groups: [
        ['open', 'Not yet due', 3],
        ['overdue', 'Overdue', 2],
        ['draft', 'Still a draft', 1],
      ],
      doc: 'How much money waits to be paid, and how urgent it is.',
      title: 'Bills to pay',
      what: 'State',
      measure: 'Amount',
      adds: true,
      empty: 'There are no bills',
    }),
  ),
  'month-end/closing-progress': progress({
    entity: 'task',
    doc: 'The check of the month that is being done.',
    title: 'Closing the month',
    empty: 'Nothing is being checked',
    sort: 'dueAt',
    status: 'doing',
    filters: "kind: 'check'",
    with: "kind: 'check'",
    moments: [
      ['Handed out', 'createdAt'],
      ['Due', 'dueAt'],
    ],
    next: { doing: 'Finish it before the month is closed.' },
  }),
  'tax-returns/next-tax-return': spotlight({
    entity: 'document',
    doc: 'The next report to hand in.',
    title: 'Next tax return',
    filters: "kind: 'report'",
    with: "kind: 'report'",
    sort: 'endsAt',
    empty: 'No report is waiting',
    path: 'finance/tax-returns',
    linkLabel: 'All tax returns',
  }),
  'budgets/budget-used': collection({
    entity: 'budget',
    doc: 'The budgets, and how far they are used.',
    title: 'Budgets',
    empty: 'No budget is planned',
    as: 'rows',
  }),
};
