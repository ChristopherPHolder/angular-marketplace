import { FormStep } from '@marketplace/core/forms/util';
import { PLAN_PERIOD_OPTIONS } from '@marketplace/entities/plan/model';

/** What “Create a maintenance schedule” asks, in the order it asks it. */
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
        { name: 'summary', label: 'In short', type: 'long-text' },
      ],
    },
  },
  {
    name: 'The details',
    schema: {
      fields: [
        {
          name: 'period',
          label: 'Paid',
          type: 'choice',
          required: true,
          options: [...PLAN_PERIOD_OPTIONS],
        },
        { name: 'features', label: 'What is in it', type: 'text' },
        {
          name: 'trialDays',
          label: 'Free to try',
          type: 'number',
          required: true,
          min: 0,
        },
        {
          name: 'price',
          label: 'Price',
          type: 'number',
          required: true,
          min: 0,
        },
      ],
    },
  },
];
