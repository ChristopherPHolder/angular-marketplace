import { toOptions } from '@marketplace/core/forms/util';
import { SEGMENT_VIEWS } from '@marketplace/entities/segment/ui';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { RetentionStore } from '@marketplace/recurring/retention/data-access';
import { SUBSCRIPTION_VIEWS } from '@marketplace/entities/subscription/ui';

/** Keeping those who want to leave. */
export const routes = pagesOf(
  {
    domain: 'recurring/retention',
    access: 'permission',
    store: RetentionStore,
    views: SUBSCRIPTION_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'cancellation-requests',
      title: 'Cancellation requests',
      intro: 'People who asked to stop.',
    },
    {
      page: 'detail',
      name: 'cancellation-case',
      title: 'Cancellation case',
    },
    {
      page: 'ask',
      name: 'build-a-save-offer',
      title: 'Build a save offer',
      intro: 'Make something better than leaving.',
      submit: 'Save the offer',
      done: 'The offer shows up in matching cases.',
      steps: [
        {
          name: 'Offer',
          schema: {
            fields: [
              {
                name: 'name',
                label: 'Name',
                type: 'text',
                required: true,
                autocomplete: 'name',
              },
              {
                name: 'kind',
                label: 'Kind',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Discount',
                  'Pause',
                  'Smaller plan',
                  'Free month',
                ]),
              },
              {
                name: 'reason',
                label: 'For reason',
                type: 'choice',
                options: toOptions(['Price', 'Unused', 'Problems']),
              },
              { name: 'runsUntil', label: 'Runs until', type: 'date' },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'retention-results',
      title: 'Retention results',
      intro: 'Which offers keep people, and which do not.',
      views: SEGMENT_VIEWS,
      all: 'segments',
      notes: [
        {
          heading: 'Listen first',
          text: 'An offer that ignores the reason rarely works.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'record-why-they-left',
      title: 'Record why they left',
      intro: 'Note the real reason while it is known.',
      submit: 'Save',
      done: 'Thank you. It helps us improve.',
      steps: [
        {
          name: 'Why',
          schema: {
            fields: [
              {
                name: 'subscriptionReference',
                label: 'Subscription reference',
                type: 'text',
                required: true,
              },
              {
                name: 'reason',
                label: 'Reason',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Price',
                  'Not used',
                  'Missing feature',
                  'Poor service',
                  'Other',
                ]),
              },
              {
                name: 'theirWords',
                label: 'In their words',
                type: 'long-text',
              },
            ],
          },
        },
      ],
    },
  ],
);
