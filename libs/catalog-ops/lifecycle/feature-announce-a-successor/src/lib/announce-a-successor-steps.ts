import { FormStep } from '@marketplace/core/forms/util';

/** What “Announce a successor” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Announce a successor',
    schema: {
      fields: [
        {
          name: 'oldProductNumber',
          label: 'Old product number',
          type: 'text',
          required: true,
        },
        {
          name: 'newProductNumber',
          label: 'New product number',
          type: 'text',
          required: true,
        },
        { name: 'from', label: 'From', type: 'date', required: true },
        { name: 'message', label: 'Message', type: 'long-text' },
      ],
    },
  },
];
