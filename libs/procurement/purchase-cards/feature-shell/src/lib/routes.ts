import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { PurchaseCardsStore } from '@marketplace/procurement/purchase-cards/data-access';
import { PAYMENT_VIEWS } from '@marketplace/entities/payment/ui';

/** Company cards for small purchases. */
export const routes = pagesOf(
  {
    domain: 'procurement/purchase-cards',
    access: 'signed-in',
    store: PurchaseCardsStore,
    views: PAYMENT_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'purchase-cards',
      title: 'Purchase cards',
      intro: 'Every card, who holds it and what is left this month.',
    },
    {
      page: 'detail',
      name: 'purchase-card',
      title: 'Purchase card',
    },
    {
      page: 'ask',
      name: 'request-a-card',
      title: 'Request a card',
      intro: 'For small purchases that are not worth an order.',
      submit: 'Request it',
      done: 'Your request went to your manager.',
      about: 'user',
      steps: [
        {
          name: 'Card',
          schema: {
            fields: [
              {
                name: 'who',
                label: 'Who is it for?',
                type: 'text',
                required: true,
              },
              {
                name: 'monthlyLimit',
                label: 'Monthly limit',
                type: 'number',
                required: true,
                min: 50,
                max: 50000,
              },
              {
                name: 'cardType',
                label: 'Card type',
                type: 'choice',
                options: toOptions(['Physical', 'Virtual']),
              },
            ],
          },
        },
        {
          name: 'Purpose',
          schema: {
            fields: [
              {
                name: 'willBeUsed',
                label: 'What will it be used for?',
                type: 'long-text',
                required: true,
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'card-spending',
      title: 'Card spending',
      intro: 'Where card money goes, month by month.',
      notes: [
        {
          heading: 'Receipts',
          text: 'Add them within two weeks, while you still have the paper.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'change-a-card-limit',
      title: 'Change a card limit',
      intro: 'Raise or lower what a card may spend.',
      submit: 'Ask for the change',
      done: 'The request is with the card owner.',
      about: 'user',
      steps: [
        {
          name: 'Limit',
          schema: {
            fields: [
              {
                name: 'cardEnding',
                label: 'Card ending in',
                type: 'text',
                required: true,
              },
              {
                name: 'newMonthlyLimit',
                label: 'New monthly limit',
                type: 'number',
                required: true,
                min: 0,
                max: 100000,
              },
              { name: 'untilWhen', label: 'Until when?', type: 'date' },
              {
                name: 'reason',
                label: 'Reason',
                type: 'long-text',
                required: true,
              },
            ],
          },
        },
      ],
    },
  ],
);
