import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Request a lab test” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Request a lab test',
    schema: {
      fields: [
        {
          name: 'articleTest',
          label: 'Article to test',
          type: 'text',
          required: true,
        },
        {
          name: 'test',
          label: 'Test for',
          type: 'choice',
          required: true,
          options: toOptions([
            'Chemicals',
            'Electrical safety',
            'Fire',
            'Strength',
          ]),
        },
        { name: 'neededBy', label: 'Needed by', type: 'date' },
      ],
    },
  },
];
