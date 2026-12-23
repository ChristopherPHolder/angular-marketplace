import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Approve a supplier for spend” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Approve a supplier for spend',
    schema: {
      fields: [
        { name: 'supplier', label: 'Supplier', type: 'text', required: true },
        {
          name: 'decision',
          label: 'Decision',
          type: 'choice',
          required: true,
          options: toOptions([
            'Approved',
            'Approved with limits',
            'Not approved',
          ]),
        },
        {
          name: 'yearlyLimit',
          label: 'Yearly limit',
          type: 'number',
          min: 0,
          max: 100000000,
        },
        { name: 'review', label: 'Review on', type: 'date', required: true },
      ],
    },
  },
];
