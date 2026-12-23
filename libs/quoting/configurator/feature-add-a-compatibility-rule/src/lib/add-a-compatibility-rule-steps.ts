import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Add a compatibility rule” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Add a compatibility rule',
    schema: {
      fields: [
        {
          name: 'ifThisChosen',
          label: 'If this is chosen',
          type: 'text',
          required: true,
        },
        {
          name: 'thenThis',
          label: 'Then this is',
          type: 'choice',
          required: true,
          options: toOptions(['Required', 'Forbidden']),
        },
        {
          name: 'thisOption',
          label: 'This option',
          type: 'text',
          required: true,
        },
        {
          name: 'messageShownBuyer',
          label: 'Message shown to the buyer',
          type: 'text',
          required: true,
        },
      ],
    },
  },
];
