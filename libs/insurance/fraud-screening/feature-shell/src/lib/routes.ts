import { toOptions } from '@marketplace/core/forms/util';
import { CLAIM_VIEWS } from '@marketplace/entities/claim/ui';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { FraudScreeningStore } from '@marketplace/insurance/fraud-screening/data-access';
import { ABUSE_REPORT_VIEWS } from '@marketplace/entities/abuse-report/ui';

/** Claims that don’t add up. */
export const routes = pagesOf(
  {
    domain: 'insurance/fraud-screening',
    access: 'permission',
    store: FraudScreeningStore,
    views: ABUSE_REPORT_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'suspicious-claims',
      title: 'Suspicious claims',
      intro: 'What the signals picked out.',
    },
    {
      page: 'detail',
      name: 'suspicion-file',
      title: 'Suspicion file',
    },
    {
      page: 'ask',
      name: 'investigate-a-claim',
      title: 'Investigate a claim',
      intro: 'Check the facts before anybody is accused.',
      submit: 'Open the file',
      done: 'The investigation is recorded.',
      steps: [
        {
          name: 'File',
          schema: {
            fields: [
              {
                name: 'claimNumber',
                label: 'Claim number',
                type: 'text',
                required: true,
              },
              {
                name: 'suspicion',
                label: 'Suspicion',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Staged damage',
                  'Claimed twice',
                  'Bought after the loss',
                  'False documents',
                ]),
              },
            ],
          },
        },
        {
          name: 'Plan',
          schema: {
            fields: [
              {
                name: 'check',
                label: 'What to check',
                type: 'long-text',
                required: true,
              },
              { name: 'holdPayment', label: 'Hold payment', type: 'yes-no' },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'fraud-signals',
      title: 'Fraud signals',
      intro: 'Which signals catch something and which only cry wolf.',
      views: CLAIM_VIEWS,
      all: 'claims',
    },
    {
      page: 'settings',
      name: 'tune-a-signal',
      title: 'Tune a signal',
      intro: 'Fewer false alarms, more real finds.',
      submit: 'Save the signal',
      done: 'New claims are scored this way.',
      steps: [
        {
          name: 'Signal',
          schema: {
            fields: [
              {
                name: 'signalName',
                label: 'Signal name',
                type: 'text',
                required: true,
              },
              {
                name: 'thresholdScore',
                label: 'Threshold score',
                type: 'number',
                required: true,
                min: 0,
                max: 100,
              },
            ],
          },
        },
        {
          name: 'Action',
          schema: {
            fields: [
              {
                name: 'then',
                label: 'Then',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Note it',
                  'Ask for proof',
                  'Hold for review',
                ]),
              },
            ],
          },
        },
      ],
    },
  ],
);
