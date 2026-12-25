import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { HomeStore } from '@marketplace/treasury/home/data-access';
import { BANK_TRANSACTION_VIEWS } from '@marketplace/entities/bank-transaction/ui';

/** Accounts, what moves through them, and what is left. */
export const routes = pagesOf(
  {
    domain: 'treasury/home',
    access: 'permission',
    store: HomeStore,
    views: BANK_TRANSACTION_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'bank-accounts',
      title: 'Bank accounts',
      intro: 'Movements on our accounts.',
    },
    {
      page: 'detail',
      name: 'bank-account',
      title: 'Bank account',
    },
    {
      page: 'ask',
      name: 'open-a-bank-account',
      title: 'Open a bank account',
      intro: 'Ask for a new account at one of our banks.',
      submit: 'Request the account',
      done: 'The request is with finance.',
      steps: [
        {
          name: 'Account',
          schema: {
            fields: [
              {
                name: 'purposeAccount',
                label: 'Purpose of the account',
                type: 'text',
                required: true,
              },
              {
                name: 'currency',
                label: 'Currency',
                type: 'choice',
                required: true,
                options: toOptions(['Euro', 'Dollar', 'Pound', 'Franc']),
              },
              {
                name: 'whoMaySign',
                label: 'Who may sign',
                type: 'text',
                required: true,
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'cash-position',
      title: 'Cash position',
      intro: 'What we hold today.',
      notes: [
        {
          heading: 'Morning check',
          text: 'Look before the first payment run, not after.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'move-money',
      title: 'Move money',
      intro: 'Shift funds between our own accounts.',
      submit: 'Prepare the transfer',
      done: 'The transfer is prepared for release.',
      steps: [
        {
          name: 'Transfer',
          schema: {
            fields: [
              {
                name: 'fromAccount',
                label: 'From account',
                type: 'text',
                required: true,
              },
              {
                name: 'account',
                label: 'To account',
                type: 'text',
                required: true,
              },
              {
                name: 'sum',
                label: 'Sum',
                type: 'number',
                required: true,
                min: 1,
                max: 100000000,
              },
              { name: 'valueDate', label: 'Value date', type: 'date' },
            ],
          },
        },
      ],
    },
  ],
);
