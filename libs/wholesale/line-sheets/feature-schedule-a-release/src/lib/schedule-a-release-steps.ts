import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Schedule a release” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Release',
    schema: {
      fields: [
        {
          name: 'sheetName',
          label: 'Sheet name',
          type: 'text',
          required: true,
        },
        { name: 'release', label: 'Release on', type: 'date', required: true },
        { name: 'at', label: 'At', type: 'time' },
      ],
    },
  },
  {
    name: 'Audience',
    schema: {
      fields: [
        {
          name: 'dealerLevels',
          label: 'Dealer levels',
          type: 'choices',
          required: true,
          options: toOptions(['Registered', 'Silver', 'Gold', 'Flagship']),
        },
        { name: 'noteDealers', label: 'Note to dealers', type: 'long-text' },
      ],
    },
  },
];
