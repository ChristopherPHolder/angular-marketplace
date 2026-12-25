import { toOptions } from '@marketplace/core/forms/util';
import { ORDER_VIEWS } from '@marketplace/entities/order/ui';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { HomeStore } from '@marketplace/returns-center/home/data-access';
import { CLAIM_VIEWS } from '@marketplace/entities/claim/ui';

/** Goods coming back, and the decisions they wait for. */
export const routes = pagesOf(
  {
    domain: 'returns-center/home',
    access: 'permission',
    store: HomeStore,
    views: CLAIM_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'return-requests',
      title: 'Return requests',
      intro: 'Open requests, with the deadline for an answer.',
    },
    {
      page: 'detail',
      name: 'return-request',
      title: 'Return request',
    },
    {
      page: 'ask',
      name: 'open-a-return-for-a-customer',
      title: 'Open a return for a customer',
      intro: 'For somebody who called instead of clicking.',
      submit: 'Open the return',
      done: 'The customer gets a return label.',
      about: 'order',
      steps: [
        {
          name: 'Order',
          schema: {
            fields: [
              {
                name: 'orderNumber',
                label: 'Order number',
                type: 'text',
                required: true,
              },
              {
                name: 'itemComingBack',
                label: 'Item coming back',
                type: 'text',
                required: true,
              },
            ],
          },
        },
        {
          name: 'Reason',
          schema: {
            fields: [
              {
                name: 'reason',
                label: 'Reason',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Damaged',
                  'Not as described',
                  'Changed their mind',
                  'Wrong item',
                ]),
              },
              {
                name: 'theyWant',
                label: 'What they want',
                type: 'choice',
                required: true,
                options: toOptions(['Refund', 'Replacement', 'Repair']),
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'returns-overview',
      title: 'Returns overview',
      intro: 'Returns this week, their value and the queue.',
      views: ORDER_VIEWS,
      all: 'orders',
    },
    {
      page: 'ask',
      name: 'decide-returns-in-bulk',
      title: 'Decide returns in bulk',
      intro: 'One answer for many alike.',
      submit: 'Apply the decision',
      done: 'Every chosen return has its answer.',
      about: 'order',
      steps: [
        {
          name: 'Cases',
          schema: {
            fields: [
              {
                name: 'returnNumbers',
                label: 'Return numbers',
                type: 'long-text',
                required: true,
              },
              {
                name: 'decision',
                label: 'Decision',
                type: 'choice',
                required: true,
                options: toOptions(['Accept', 'Reject', 'Ask for pictures']),
              },
            ],
          },
        },
        {
          name: 'Reason',
          schema: {
            fields: [
              {
                name: 'messageBuyers',
                label: 'Message to the buyers',
                type: 'long-text',
              },
            ],
          },
        },
      ],
    },
  ],
);
