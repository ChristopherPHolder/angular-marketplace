import { pagesOf } from '@marketplace/core/kinds/feature';
import { LedgerStore } from '@marketplace/finance/ledger/data-access';
import { LEDGER_ENTRY_VIEWS } from '@marketplace/entities/ledger-entry/ui';

/** Every entry in the books. */
export const routes = pagesOf(
  {
    domain: 'finance/ledger',
    access: 'permission',
    store: LedgerStore,
    views: LEDGER_ENTRY_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'ledger',
      title: 'Ledger',
      intro: 'Every entry, the newest first. Drafts wait to be posted.',
    },
    {
      page: 'detail',
      name: 'ledger-entry',
      title: 'Ledger entry',
    },
    {
      page: 'create',
      name: 'book-an-entry',
      title: 'Book an entry',
      intro: 'Say what it was for, which side it goes on, and when.',
      submit: 'Book it',
      done: 'It is in the books as a draft.',
    },
  ],
);
