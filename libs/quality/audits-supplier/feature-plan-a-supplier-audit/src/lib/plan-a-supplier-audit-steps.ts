import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Plan a supplier audit” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Plan a supplier audit',
    schema: {
      fields: [
        {
          name: 'supplierAudit',
          label: 'Supplier to audit',
          type: 'text',
          required: true,
        },
        {
          name: 'visitDate',
          label: 'Visit date',
          type: 'date',
          required: true,
        },
        {
          name: 'focus',
          label: 'Focus',
          type: 'choice',
          required: true,
          options: toOptions([
            'Quality system',
            'Working conditions',
            'Environment',
            'Traceability',
          ]),
        },
      ],
    },
  },
];
