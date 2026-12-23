import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Schedule a collection” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Collection',
    schema: {
      fields: [
        {
          name: 'locationName',
          label: 'Location name',
          type: 'text',
          required: true,
        },
        { name: 'day', label: 'Day', type: 'date', required: true },
      ],
    },
  },
  {
    name: 'Load',
    schema: {
      fields: [
        {
          name: 'parcelsWaiting',
          label: 'Parcels waiting',
          type: 'number',
          required: true,
          min: 1,
          max: 1000,
        },
        {
          name: 'timeWindow',
          label: 'Time window',
          type: 'choice',
          options: toOptions(['Morning', 'Afternoon', 'Evening']),
        },
      ],
    },
  },
];
