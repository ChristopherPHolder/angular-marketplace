import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { PayoutRunsStore } from '@marketplace/commissions/payout-runs/data-access';
import { PAYOUT_VIEWS } from '@marketplace/entities/payout/ui';

/** Money going out to sellers. */
export const routes = pagesOf(
  {
    domain: 'commissions/payout-runs',
    access: 'permission',
    store: PayoutRunsStore,
    views: PAYOUT_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'payout-runs',
      title: 'Payout runs',
      intro: 'Payouts scheduled, sent and held.',
    },
    {
      page: 'detail',
      name: 'payout-run',
      title: 'Payout run',
    },
    {
      page: 'ask',
      name: 'schedule-a-payout-run',
      title: 'Schedule a payout run',
      intro: 'Pay everybody who is due, in one go.',
      submit: 'Schedule it',
      done: 'The run is planned. You see its total the day before.',
      steps: [
        {
          name: 'Run',
          schema: {
            fields: [
              { name: 'pay', label: 'Pay on', type: 'date', required: true },
              {
                name: 'includeSalesUp',
                label: 'Include sales up to',
                type: 'date',
                required: true,
              },
            ],
          },
        },
        {
          name: 'Filter',
          schema: {
            fields: [
              {
                name: 'smallestPayoutEuro',
                label: 'Smallest payout in euro',
                type: 'number',
                min: 0,
                max: 10000,
              },
              {
                name: 'skipSellersUnder',
                label: 'Skip sellers under review',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'cash-flow',
      title: 'Cash flow',
      intro: 'Money in, money held and money about to leave.',
    },
    {
      page: 'ask',
      name: 'hold-a-payout',
      title: 'Hold a payout',
      intro: 'Stop a payment while something is unclear.',
      submit: 'Hold the money',
      done: 'The payout is held and the seller is told.',
      steps: [
        {
          name: 'Payout',
          schema: {
            fields: [
              {
                name: 'payoutReference',
                label: 'Payout reference',
                type: 'text',
                required: true,
              },
              {
                name: 'reason',
                label: 'Reason',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Open dispute',
                  'Missing tax number',
                  'Suspected fraud',
                  'Negative balance',
                ]),
              },
            ],
          },
        },
        {
          name: 'Note',
          schema: {
            fields: [
              {
                name: 'messageSeller',
                label: 'Message to the seller',
                type: 'long-text',
                required: true,
              },
              { name: 'lookAgain', label: 'Look again on', type: 'date' },
            ],
          },
        },
      ],
    },
  ],
);
