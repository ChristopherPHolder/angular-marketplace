import { FormStep } from '@marketplace/core/forms/util';

/** What “Upload a rate card” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Card',
    schema: {
      fields: [
        {
          name: 'carrierName',
          label: 'Carrier name',
          type: 'text',
          required: true,
        },
        {
          name: 'linkFile',
          label: 'Link to the file',
          type: 'link',
          required: true,
        },
      ],
    },
  },
  {
    name: 'Validity',
    schema: {
      fields: [
        {
          name: 'validFrom',
          label: 'Valid from',
          type: 'date',
          required: true,
        },
        { name: 'validUntil', label: 'Valid until', type: 'date' },
      ],
    },
  },
];
