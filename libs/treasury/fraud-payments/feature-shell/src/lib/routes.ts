import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { FraudPaymentsStore } from '@marketplace/treasury/fraud-payments/data-access';
import { ABUSE_REPORT_VIEWS } from '@marketplace/entities/abuse-report/ui';

/** Payments that look wrong. */
export const routes = pagesOf(
  {
    domain: 'treasury/fraud-payments',
    access: 'permission',
    store: FraudPaymentsStore,
    views: ABUSE_REPORT_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'flagged-payments',
      title: 'Flagged payments',
      intro: 'Reports of suspect payments.',
    },
    {
      page: 'detail',
      name: 'flagged-payment',
      title: 'Flagged payment',
    },
    {
      page: 'ask',
      name: 'review-a-payment',
      title: 'Review a payment',
      intro: 'Decide whether a flagged payment is honest.',
      submit: 'Record the review',
      done: 'The review is recorded.',
      steps: [
        {
          name: 'Review',
          schema: {
            fields: [
              {
                name: 'suspectPaymentReference',
                label: 'Suspect payment reference',
                type: 'text',
                required: true,
              },
              {
                name: 'outcome',
                label: 'Outcome',
                type: 'choice',
                required: true,
                options: toOptions(['Genuine', 'Fraud', 'Ask the buyer']),
              },
              { name: 'signsSaw', label: 'Signs you saw', type: 'long-text' },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'fraud-losses',
      title: 'Fraud losses',
      intro: 'What fraud has cost.',
      notes: [
        {
          heading: 'False alarms',
          text: 'Every honest buyer blocked is a sale lost. Count those too.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'write-a-payment-rule',
      title: 'Write a payment rule',
      intro: 'Flag or block payments that match a pattern.',
      submit: 'Submit the rule',
      done: 'The rule is up for review.',
      steps: [
        {
          name: 'Rule',
          schema: {
            fields: [
              {
                name: 'nameRule',
                label: 'Name of the rule',
                type: 'text',
                required: true,
              },
              {
                name: 'flagAmountsAbove',
                label: 'Flag amounts above',
                type: 'number',
                min: 1,
                max: 1000000,
              },
              {
                name: 'action',
                label: 'Action',
                type: 'choice',
                required: true,
                options: toOptions(['Flag', 'Hold', 'Block']),
              },
            ],
          },
        },
      ],
    },
  ],
);
