import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Write a payment rule” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Write a payment rule',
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
];
