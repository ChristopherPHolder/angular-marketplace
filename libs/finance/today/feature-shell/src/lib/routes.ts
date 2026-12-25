import { pagesOf } from '@marketplace/core/kinds/feature';
import { TodayStore } from '@marketplace/finance/today/data-access';
import { LEDGER_ENTRY_VIEWS } from '@marketplace/entities/ledger-entry/ui';

/** The money of the company at a glance. */
export const routes = pagesOf(
  {
    domain: 'finance/today',
    access: 'permission',
    store: TodayStore,
    views: LEDGER_ENTRY_VIEWS,
  },
  [
    {
      page: 'overview',
      name: 'finance-today',
      title: 'Finance today',
      intro:
        'What came in, what goes out, and what somebody still has to look at.',
      notes: [
        {
          heading: 'Before you close the day',
          text: 'Match what the bank sent, and post what still waits as a draft.',
        },
      ],
    },
  ],
);
