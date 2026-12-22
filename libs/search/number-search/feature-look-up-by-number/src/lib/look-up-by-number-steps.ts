import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Look up by number” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Look up by number',
    schema: {
      fields: [
        {
          name: 'kindNumber',
          label: 'Kind of number',
          type: 'choice',
          required: true,
          options: toOptions([
            'Article number',
            'Part number',
            'Licence plate',
            'ISBN',
          ]),
        },
        { name: 'number', label: 'The number', type: 'text', required: true },
      ],
    },
  },
];
