import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Rerun failed invoices” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Rerun failed invoices',
    schema: {
      fields: [
        {
          name: 'runReference',
          label: 'Run reference',
          type: 'text',
          required: true,
        },
        {
          name: 'onlyThose',
          label: 'Only those with',
          type: 'choice',
          options: toOptions([
            'Any failure',
            'Payment refused',
            'Missing address',
          ]),
        },
      ],
    },
  },
];
