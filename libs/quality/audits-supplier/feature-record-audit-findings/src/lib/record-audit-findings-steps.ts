import { FormStep } from '@marketplace/core/forms/util';

/** What “Record audit findings” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Record audit findings',
    schema: {
      fields: [
        {
          name: 'auditedSupplier',
          label: 'Audited supplier',
          type: 'text',
          required: true,
        },
        {
          name: 'scoreOut100',
          label: 'Score out of 100',
          type: 'number',
          required: true,
          min: 0,
          max: 100,
        },
        { name: 'mustImprove', label: 'What must improve', type: 'long-text' },
      ],
    },
  },
];
