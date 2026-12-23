import { FormStep } from '@marketplace/core/forms/util';

/** What “Final check” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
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
        { name: 'clean', label: 'It is clean', type: 'yes-no', required: true },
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
];
