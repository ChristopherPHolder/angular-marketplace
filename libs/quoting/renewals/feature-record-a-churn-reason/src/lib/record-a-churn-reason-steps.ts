import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Record a churn reason” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Record a churn reason',
    schema: {
      fields: [
        {
          name: 'contractNumber',
          label: 'Contract number',
          type: 'text',
          required: true,
        },
        {
          name: 'mainReason',
          label: 'Main reason',
          type: 'choice',
          required: true,
          options: toOptions([
            'Price',
            'Product fit',
            'Service',
            'Competitor',
            'No longer needed',
          ]),
        },
        { name: 'details', label: 'Details', type: 'long-text' },
      ],
    },
  },
];
