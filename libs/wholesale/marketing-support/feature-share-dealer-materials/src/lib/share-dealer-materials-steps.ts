import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Share dealer materials” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Files',
    schema: {
      fields: [
        { name: 'title', label: 'Title', type: 'text', required: true },
        {
          name: 'linkFiles',
          label: 'Link to the files',
          type: 'link',
          required: true,
        },
      ],
    },
  },
  {
    name: 'Who and how long',
    schema: {
      fields: [
        {
          name: 'dealerLevels',
          label: 'Dealer levels',
          type: 'choices',
          required: true,
          options: toOptions(['Registered', 'Silver', 'Gold', 'Flagship']),
        },
        { name: 'usableUntil', label: 'Usable until', type: 'date' },
      ],
    },
  },
];
