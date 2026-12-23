import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Order a translation” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Listing',
    schema: {
      fields: [
        {
          name: 'listingNumber',
          label: 'Listing number',
          type: 'text',
          required: true,
        },
        {
          name: 'into',
          label: 'Into',
          type: 'choice',
          required: true,
          options: toOptions([
            'German',
            'French',
            'Spanish',
            'Italian',
            'Polish',
          ]),
        },
      ],
    },
  },
  {
    name: 'Service',
    schema: {
      fields: [
        {
          name: 'quality',
          label: 'Quality',
          type: 'choice',
          required: true,
          options: toOptions([
            'Machine only',
            'Machine then person',
            'Person only',
          ]),
        },
        { name: 'neededBy', label: 'Needed by', type: 'date' },
      ],
    },
  },
];
