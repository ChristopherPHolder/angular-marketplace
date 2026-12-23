import { FormStep } from '@marketplace/core/forms/util';

/** What “Adjust a forecast” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Adjust a forecast',
    schema: {
      fields: [
        {
          name: 'forecastName',
          label: 'Forecast name',
          type: 'text',
          required: true,
        },
        {
          name: 'weekConcerned',
          label: 'Week concerned',
          type: 'date',
          required: true,
        },
        {
          name: 'changeAmount',
          label: 'Change in amount',
          type: 'number',
          required: true,
          min: -10000000,
          max: 10000000,
        },
        { name: 'why', label: 'Why', type: 'long-text' },
      ],
    },
  },
];
