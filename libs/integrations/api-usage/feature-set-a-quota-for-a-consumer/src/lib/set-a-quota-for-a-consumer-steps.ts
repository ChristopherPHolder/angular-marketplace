import { FormStep } from '@marketplace/core/forms/util';

/** What “Set a quota for a consumer” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Consumer',
    schema: {
      fields: [
        { name: 'keyName', label: 'Key name', type: 'text', required: true },
        {
          name: 'requestsPerMinute',
          label: 'Requests per minute',
          type: 'number',
          required: true,
          min: 1,
          max: 100000,
        },
      ],
    },
  },
  {
    name: 'Extra',
    schema: {
      fields: [
        {
          name: 'requestsPerDay',
          label: 'Requests per day',
          type: 'number',
          min: 1,
          max: 100000000,
        },
        {
          name: 'warnThemPercent',
          label: 'Warn them at percent',
          type: 'number',
          min: 50,
          max: 100,
        },
      ],
    },
  },
];
