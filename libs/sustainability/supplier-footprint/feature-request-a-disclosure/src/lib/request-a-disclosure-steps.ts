import { FormStep } from '@marketplace/core/forms/util';

/** What “Request a disclosure” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Request a disclosure',
    schema: {
      fields: [
        {
          name: 'supplierAsked',
          label: 'Supplier asked',
          type: 'text',
          required: true,
        },
        {
          name: 'yearCovered',
          label: 'Year covered',
          type: 'number',
          required: true,
          min: 2000,
          max: 2100,
        },
        { name: 'answerBy', label: 'Answer by', type: 'date', required: true },
      ],
    },
  },
];
