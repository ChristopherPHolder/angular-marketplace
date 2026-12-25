import { pagesOf } from '@marketplace/core/kinds/feature';
import { AccountsStore } from '@marketplace/finance/accounts/data-access';
import { LEDGER_ACCOUNT_VIEWS } from '@marketplace/entities/ledger-account/ui';

/** The accounts money is booked on. */
export const routes = pagesOf(
  {
    domain: 'finance/accounts',
    access: 'permission',
    store: AccountsStore,
    views: LEDGER_ACCOUNT_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'ledger-accounts',
      title: 'Ledger accounts',
      intro: 'Every account with its balance.',
    },
    {
      page: 'detail',
      name: 'ledger-account',
      title: 'Ledger account',
    },
  ],
);
