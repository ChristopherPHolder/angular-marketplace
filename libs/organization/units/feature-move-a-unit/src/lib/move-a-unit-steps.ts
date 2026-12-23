import { FormStep } from '@marketplace/core/forms/util';

/** What “Move a unit” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Move a unit',
    schema: {
      fields: [
        { name: 'unit', label: 'Unit', type: 'text', required: true },
        {
          name: 'newParent',
          label: 'New parent',
          type: 'text',
          required: true,
        },
        {
          name: 'effectiveFrom',
          label: 'Effective from',
          type: 'date',
          required: true,
        },
      ],
    },
  },
];
