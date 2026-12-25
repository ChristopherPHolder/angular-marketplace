import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { DepositsStore } from '@marketplace/rentals/deposits/data-access';
import { PAYMENT_VIEWS } from '@marketplace/entities/payment/ui';

/** Money held until the asset is back and well. */
export const routes = pagesOf(
  {
    domain: 'rentals/deposits',
    access: 'signed-in',
    store: DepositsStore,
    views: PAYMENT_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'deposits-held',
      title: 'Deposits held',
      intro: 'All deposits you hold right now.',
    },
    {
      page: 'detail',
      name: 'deposit',
      title: 'Deposit',
    },
    {
      page: 'ask',
      name: 'take-a-deposit',
      title: 'Take a deposit',
      intro: 'Secure a rental before the keys leave the desk.',
      submit: 'Take the deposit',
      done: 'The deposit is held.',
      steps: [
        {
          name: 'Deposit',
          schema: {
            fields: [
              {
                name: 'rentalNumber',
                label: 'Rental number',
                type: 'text',
                required: true,
              },
              {
                name: 'sumHold',
                label: 'Sum to hold',
                type: 'number',
                required: true,
                min: 10,
                max: 50000,
              },
              {
                name: 'paid',
                label: 'How it is paid',
                type: 'choice',
                required: true,
                options: toOptions(['Card', 'Bank transfer', 'Cash']),
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'deposit-overview',
      title: 'Deposit overview',
      intro: 'How much is held, and how long it usually stays.',
      notes: [
        {
          heading: 'Return quickly',
          text: 'Renters remember a slow refund longer than a good car. Release on the day of the check-in.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'release-a-deposit',
      title: 'Release a deposit',
      intro: 'Give back all of it, or keep a part and say why.',
      submit: 'Release it',
      done: 'The money is on its way back.',
      steps: [
        {
          name: 'Release',
          schema: {
            fields: [
              {
                name: 'depositReference',
                label: 'Deposit reference',
                type: 'text',
                required: true,
              },
              {
                name: 'amountKeep',
                label: 'Amount you keep',
                type: 'number',
                min: 0,
                max: 50000,
              },
              {
                name: 'reasonKeeping',
                label: 'Reason for keeping it',
                type: 'long-text',
              },
            ],
          },
        },
      ],
    },
  ],
);
