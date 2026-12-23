import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Scan papers” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Files',
    schema: {
      fields: [
        {
          name: 'linkScans',
          label: 'Link to the scans',
          type: 'link',
          required: true,
        },
        {
          name: 'manyPages',
          label: 'How many pages',
          type: 'number',
          min: 1,
          max: 500,
        },
      ],
    },
  },
  {
    name: 'Help us sort',
    schema: {
      fields: [
        {
          name: 'areThey',
          label: 'What are they?',
          type: 'choice',
          options: toOptions(['Invoices', 'Contracts', 'Letters', 'A mix']),
        },
        { name: 'dateThem', label: 'Date on them', type: 'date' },
      ],
    },
  },
];
