import { CONVERSATION_VIEWS } from '@marketplace/entities/conversation/ui';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { NegotiationsStore } from '@marketplace/quoting/negotiations/data-access';
import { QUOTE_VIEWS } from '@marketplace/entities/quote/ui';

/** The back and forth until both agree. */
export const routes = pagesOf(
  {
    domain: 'quoting/negotiations',
    access: 'permission',
    store: NegotiationsStore,
    views: QUOTE_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'negotiations',
      title: 'Negotiations',
      intro: 'Offers under discussion.',
      views: CONVERSATION_VIEWS,
      all: 'conversations',
    },
    {
      page: 'detail',
      name: 'negotiation-thread',
      title: 'Negotiation thread',
    },
    {
      page: 'ask',
      name: 'send-a-counter-offer',
      title: 'Send a counter offer',
      intro: 'Answer with new numbers and a reason.',
      submit: 'Send it',
      done: 'Sent. The customer has seven days.',
      steps: [
        {
          name: 'Counter',
          schema: {
            fields: [
              {
                name: 'quoteNumber',
                label: 'Quote number',
                type: 'text',
                required: true,
              },
              {
                name: 'newTotal',
                label: 'New total',
                type: 'number',
                required: true,
                min: 0,
                max: 100000000,
              },
              {
                name: 'changesThem',
                label: 'What changes for them?',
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
      name: 'negotiation-outcomes',
      title: 'Negotiation outcomes',
      intro: 'What was asked and what was given.',
      notes: [
        {
          heading: 'Trade, not give',
          text: 'Offer a discount only for something in return.',
        },
      ],
    },
    {
      page: 'settings',
      name: 'set-walk-away-terms',
      title: 'Set walk-away terms',
      intro: 'Know before the call where you will stop.',
      submit: 'Save the terms',
      done: 'Saved. You see a warning when a deal passes them.',
      steps: [
        {
          name: 'Limits',
          schema: {
            fields: [
              {
                name: 'highestDiscountPercent',
                label: 'Highest discount in percent',
                type: 'number',
                required: true,
                min: 0,
                max: 60,
              },
              {
                name: 'longestPaymentDays',
                label: 'Longest payment days',
                type: 'number',
                min: 0,
                max: 120,
              },
              {
                name: 'lowestMarginPercent',
                label: 'Lowest margin in percent',
                type: 'number',
                required: true,
                min: 0,
                max: 90,
              },
            ],
          },
        },
      ],
    },
  ],
);
