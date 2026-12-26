import { pagesOf } from '@marketplace/core/kinds/feature';
import { FinalChecksStore } from '@marketplace/repairs/final-checks/data-access';
import { REPAIR_VIEWS } from '@marketplace/entities/repair/ui';

/** The last look before it goes back. */
export const routes = pagesOf(
  {
    domain: 'repairs/final-checks',
    access: 'permission',
    store: FinalChecksStore,
    views: REPAIR_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'items-to-check',
      title: 'Items to check',
      intro: 'Jobs that are nearly done.',
      always: { status: 'working' },
    },
    {
      page: 'ask',
      name: 'final-check',
      title: 'Final check',
      intro: 'Tick each one. Anything left open goes back to the bench.',
      submit: 'Pass it',
      done: 'It passed. The customer is told.',
      steps: [
        {
          name: 'Checks',
          schema: {
            fields: [
              {
                name: 'jobNumber',
                label: 'Job number',
                type: 'text',
                required: true,
              },
              {
                name: 'faultGone',
                label: 'The fault is gone',
                type: 'yes-no',
                required: true,
              },
              {
                name: 'clean',
                label: 'It is clean',
                type: 'yes-no',
                required: true,
              },
              {
                name: 'everyScrew',
                label: 'Every screw is in',
                type: 'yes-no',
                required: true,
              },
            ],
          },
        },
        {
          name: 'Handover',
          schema: {
            fields: [
              {
                name: 'anythingTellCustomer',
                label: 'Anything to tell the customer?',
                type: 'long-text',
              },
            ],
          },
        },
      ],
    },
  ],
);
