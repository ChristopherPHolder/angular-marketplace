import { toOptions } from '@marketplace/core/forms/util';
import { SUBSCRIPTION_VIEWS } from '@marketplace/entities/subscription/ui';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { DunningStore } from '@marketplace/recurring/dunning/data-access';
import { PAYMENT_VIEWS } from '@marketplace/entities/payment/ui';

/** Getting failed renewal payments through. */
export const routes = pagesOf(
  {
    domain: 'recurring/dunning',
    access: 'permission',
    store: DunningStore,
    views: PAYMENT_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'failed-renewals',
      title: 'Failed renewals',
      intro: 'Payments that did not go through.',
    },
    {
      page: 'detail',
      name: 'recovery-case',
      title: 'Recovery case',
    },
    {
      page: 'ask',
      name: 'write-a-dunning-schedule',
      title: 'Write a dunning schedule',
      intro: 'Say when to retry and when to write.',
      submit: 'Save the schedule',
      done: 'Saved. New failures follow it.',
      steps: [
        {
          name: 'Retries',
          schema: {
            fields: [
              {
                name: 'firstRetryAfter',
                label: 'First retry after days',
                type: 'number',
                required: true,
                min: 1,
                max: 30,
              },
              {
                name: 'secondRetryAfter',
                label: 'Second retry after days',
                type: 'number',
                min: 1,
                max: 60,
              },
              {
                name: 'pauseAfterDays',
                label: 'Pause after days',
                type: 'number',
                required: true,
                min: 1,
                max: 90,
              },
            ],
          },
        },
        {
          name: 'Messages',
          schema: {
            fields: [
              {
                name: 'tone',
                label: 'Tone',
                type: 'choice',
                options: toOptions(['Friendly', 'Neutral', 'Firm']),
              },
              {
                name: 'includePaymentLink',
                label: 'Include a payment link',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'recovery-rate',
      title: 'Recovery rate',
      intro: 'How much failed money is won back.',
      views: SUBSCRIPTION_VIEWS,
      all: 'subscriptions',
      notes: [
        {
          heading: 'Expiring cards',
          text: 'A reminder before expiry prevents many failures.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'offer-a-payment-pause',
      title: 'Offer a payment pause',
      intro: 'Keep a customer who cannot pay right now.',
      submit: 'Offer it',
      done: 'The offer is sent.',
      steps: [
        {
          name: 'Pause',
          schema: {
            fields: [
              {
                name: 'subscriptionReference',
                label: 'Subscription reference',
                type: 'text',
                required: true,
              },
              {
                name: 'months',
                label: 'Months',
                type: 'number',
                required: true,
                min: 1,
                max: 6,
              },
              {
                name: 'keepAccessDuring',
                label: 'Keep access during pause',
                type: 'yes-no',
              },
              { name: 'message', label: 'Message', type: 'long-text' },
            ],
          },
        },
      ],
    },
  ],
);
