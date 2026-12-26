import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { TraderChecksStore } from '@marketplace/trust-safety/trader-checks/data-access';
import { SELLER_VIEWS } from '@marketplace/entities/seller/ui';

/** Proof that professional sellers are who they say. */
export const routes = pagesOf(
  {
    domain: 'trust-safety/trader-checks',
    access: 'permission',
    store: TraderChecksStore,
    views: SELLER_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'trader-records',
      title: 'Trader records',
      intro: 'Professional sellers and what is still missing about them.',
    },
    {
      page: 'detail',
      name: 'trader-record',
      title: 'Trader record',
    },
    {
      page: 'ask',
      name: 'request-trader-details',
      title: 'Request trader details',
      intro: 'The law wants these details before someone trades.',
      submit: 'Ask the seller',
      done: 'The seller has been asked and has a date to answer.',
      steps: [
        {
          name: 'Request',
          schema: {
            fields: [
              {
                name: 'sellerNumber',
                label: 'Seller number',
                type: 'text',
                required: true,
              },
              {
                name: 'missingDetails',
                label: 'Missing details',
                type: 'choices',
                required: true,
                options: toOptions([
                  'Legal name',
                  'Registration number',
                  'Address',
                  'Identity document',
                  'Bank account',
                ]),
              },
            ],
          },
        },
        {
          name: 'Deadline',
          schema: {
            fields: [
              {
                name: 'answerBy',
                label: 'Answer by',
                type: 'date',
                required: true,
              },
              {
                name: 'noteSeller',
                label: 'Note to the seller',
                type: 'long-text',
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'traceability-gaps',
      title: 'Traceability gaps',
      intro: 'How many traders lack which proof.',
    },
    {
      page: 'ask',
      name: 'suspend-a-trader',
      title: 'Suspend a trader',
      intro: 'Stop sales when required details stay missing.',
      submit: 'Suspend selling',
      done: 'The trader can’t sell until the gap is closed.',
      steps: [
        {
          name: 'Trader',
          schema: {
            fields: [
              {
                name: 'sellerNumber',
                label: 'Seller number',
                type: 'text',
                required: true,
              },
              {
                name: 'reason',
                label: 'Reason',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Details missing',
                  'Proof expired',
                  'False information',
                ]),
              },
            ],
          },
        },
        {
          name: 'Effect',
          schema: {
            fields: [
              {
                name: 'explanationTrader',
                label: 'Explanation for the trader',
                type: 'long-text',
                required: true,
              },
              {
                name: 'holdOpenPayouts',
                label: 'Hold open payouts',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
  ],
);
