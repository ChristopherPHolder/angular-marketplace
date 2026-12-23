import { FormStep } from '@marketplace/core/forms/util';

/** What “Edit a cost center” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Edit a cost center',
    schema: {
      fields: [
        {
          name: 'name',
          label: 'Name',
          type: 'text',
          required: true,
          autocomplete: 'name',
        },
        {
          name: 'number',
          label: 'Number',
          type: 'number',
          required: true,
          min: 1000,
          max: 9999,
        },
        { name: 'owner', label: 'Owner', type: 'text', required: true },
        {
          name: 'warnPercent',
          label: 'Warn at percent',
          type: 'number',
          min: 50,
          max: 100,
        },
        { name: 'openNewOrders', label: 'Open for new orders', type: 'yes-no' },
      ],
    },
  },
];
