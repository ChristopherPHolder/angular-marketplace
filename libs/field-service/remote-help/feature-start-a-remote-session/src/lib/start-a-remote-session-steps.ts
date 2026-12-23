import { FormStep } from '@marketplace/core/forms/util';

/** What “Start a remote session” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Start a remote session',
    schema: {
      fields: [
        {
          name: 'customerHelp',
          label: 'Customer to help',
          type: 'text',
          required: true,
        },
        {
          name: 'problemDescribed',
          label: 'Problem described',
          type: 'long-text',
          required: true,
        },
        { name: 'visitReference', label: 'Visit reference', type: 'text' },
      ],
    },
  },
];
