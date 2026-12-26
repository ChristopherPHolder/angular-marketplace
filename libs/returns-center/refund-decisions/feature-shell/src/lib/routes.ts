import { CLAIM_VIEWS } from '@marketplace/entities/claim/ui';
import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { RefundDecisionsStore } from '@marketplace/returns-center/refund-decisions/data-access';
import { PAYMENT_VIEWS } from '@marketplace/entities/payment/ui';

/** How much money goes back. */
export const routes = pagesOf(
  {
    domain: 'returns-center/refund-decisions',
    access: 'permission',
    store: RefundDecisionsStore,
    views: PAYMENT_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'pending-refunds',
      title: 'Pending refunds',
      intro: 'Money that waits for a decision.',
      always: { status: 'disputed' },
    },
    {
      page: 'detail',
      name: 'refund-decision',
      title: 'Refund decision',
      views: CLAIM_VIEWS,
      one: 'claim',
      all: 'claims',
    },
    {
      page: 'ask',
      name: 'approve-a-partial-refund',
      title: 'Approve a partial refund',
      intro: 'Give back part when part is the fair answer.',
      submit: 'Approve',
      done: 'The buyer is told the amount.',
      steps: [
        {
          name: 'Refund',
          schema: {
            fields: [
              {
                name: 'claimNumber',
                label: 'Claim number',
                type: 'text',
                required: true,
              },
              {
                name: 'amountEuros',
                label: 'Amount in euros',
                type: 'number',
                required: true,
                min: 1,
                max: 100000,
              },
            ],
          },
        },
        {
          name: 'Why',
          schema: {
            fields: [
              {
                name: 'ground',
                label: 'Ground',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Signs of use',
                  'Missing part',
                  'Late delivery',
                  'Agreed with the buyer',
                ]),
              },
              { name: 'message', label: 'Message', type: 'long-text' },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'refund-cost',
      title: 'Refund cost',
      intro: 'What refunds cost, and how much was held back.',
      views: CLAIM_VIEWS,
      all: 'claims',
    },
    {
      page: 'settings',
      name: 'set-automatic-refunds',
      title: 'Set automatic refunds',
      intro: 'Spare people the wait where checking costs more.',
      submit: 'Save',
      done: 'Small refunds are now paid without waiting.',
      steps: [
        {
          name: 'Limits',
          schema: {
            fields: [
              {
                name: 'refundOnceUp',
                label: 'Refund at once up to',
                type: 'number',
                required: true,
                min: 0,
                max: 500,
              },
              {
                name: 'onlyBuyersOrders',
                label: 'Only for buyers with orders at least',
                type: 'number',
                min: 0,
                max: 100,
              },
            ],
          },
        },
        {
          name: 'Safety',
          schema: {
            fields: [
              {
                name: 'stopFlaggedReturners',
                label: 'Stop for flagged returners',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
  ],
);
