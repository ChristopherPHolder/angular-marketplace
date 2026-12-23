import { FormStep } from '@marketplace/core/forms/util';
import { BUDGET_PERIOD_OPTIONS } from '@marketplace/entities/budget/model';

/** What “Open a promotion budget” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'In a few words',
    schema: {
      fields: [
        {
          name: 'title',
          label: 'Name',
          type: 'text',
          required: true,
          autocomplete: 'name',
        },
        { name: 'team', label: 'Team', type: 'text' },
        {
          name: 'period',
          label: 'Per',
          type: 'choice',
          required: true,
          options: [...BUDGET_PERIOD_OPTIONS],
        },
      ],
    },
  },
  {
    name: 'Money and dates',
    schema: {
      fields: [
        {
          name: 'amount',
          label: 'Budget',
          type: 'number',
          required: true,
          min: 0,
        },
        {
          name: 'warnAt',
          label: 'Warn at',
          type: 'number',
          required: true,
          min: 0,
          max: 100,
        },
        { name: 'startsAt', label: 'From', type: 'date', required: true },
        { name: 'endsAt', label: 'Until', type: 'date', required: true },
      ],
    },
  },
];
