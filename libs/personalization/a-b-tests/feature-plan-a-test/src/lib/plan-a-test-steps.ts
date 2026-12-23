import { FormStep } from '@marketplace/core/forms/util';

/** What “Plan a test” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'In a few words',
    schema: {
      fields: [
        {
          name: 'name',
          label: 'Name',
          type: 'text',
          required: true,
          autocomplete: 'name',
        },
        {
          name: 'hypothesis',
          label: 'What we expect',
          type: 'long-text',
          required: true,
        },
        { name: 'measure', label: 'Measured by', type: 'text', required: true },
      ],
    },
  },
  {
    name: 'Money and dates',
    schema: {
      fields: [
        {
          name: 'share',
          label: 'Visitors in it',
          type: 'number',
          required: true,
          min: 0,
          max: 100,
        },
        { name: 'startedAt', label: 'Started', type: 'date' },
      ],
    },
  },
];
