import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Pause a location” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Pause',
    schema: {
      fields: [
        {
          name: 'locationName',
          label: 'Location name',
          type: 'text',
          required: true,
        },
        { name: 'from', label: 'From', type: 'date', required: true },
        { name: 'until', label: 'Until', type: 'date' },
      ],
    },
  },
  {
    name: 'Why',
    schema: {
      fields: [
        {
          name: 'reason',
          label: 'Reason',
          type: 'choice',
          required: true,
          options: toOptions([
            'Stocktake',
            'Staff shortage',
            'Building work',
            'Weather',
          ]),
        },
      ],
    },
  },
];
