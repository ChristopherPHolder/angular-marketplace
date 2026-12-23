import { FormStep } from '@marketplace/core/forms/util';

/** What “Restock a van” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Restock a van',
    schema: {
      fields: [
        { name: 'vanPlate', label: 'Van plate', type: 'text', required: true },
        {
          name: 'partsNeeded',
          label: 'Parts needed',
          type: 'long-text',
          required: true,
        },
        { name: 'readyBy', label: 'Ready by', type: 'date' },
      ],
    },
  },
];
