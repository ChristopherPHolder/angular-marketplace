import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Book a slot” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Slot',
    schema: {
      fields: [
        {
          name: 'whichPlace',
          label: 'Which place',
          type: 'choice',
          required: true,
          options: toOptions([
            'Hero banner',
            'Category strip',
            'Search top',
            'Checkout tile',
          ]),
        },
        { name: 'from', label: 'From', type: 'date', required: true },
        { name: 'until', label: 'Until', type: 'date', required: true },
      ],
    },
  },
  {
    name: 'Content',
    schema: {
      fields: [
        {
          name: 'promotionCode',
          label: 'Promotion code',
          type: 'text',
          required: true,
        },
        { name: 'noteTeam', label: 'Note for the team', type: 'long-text' },
      ],
    },
  },
];
