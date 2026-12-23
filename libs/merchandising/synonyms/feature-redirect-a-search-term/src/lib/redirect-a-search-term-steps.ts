import { FormStep } from '@marketplace/core/forms/util';

/** What “Redirect a search term” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Redirect',
    schema: {
      fields: [
        {
          name: 'searchTerm',
          label: 'Search term',
          type: 'text',
          required: true,
        },
        {
          name: 'whereSend',
          label: 'Where to send it',
          type: 'link',
          required: true,
        },
      ],
    },
  },
  {
    name: 'Time',
    schema: {
      fields: [
        { name: 'from', label: 'From', type: 'date' },
        { name: 'until', label: 'Until', type: 'date' },
      ],
    },
  },
];
