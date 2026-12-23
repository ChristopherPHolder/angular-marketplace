import { FormStep } from '@marketplace/core/forms/util';
import {
  CAMPAIGN_GOAL_OPTIONS,
  CAMPAIGN_PLACEMENT_OPTIONS,
} from '@marketplace/entities/campaign/model';

/** What “Create a campaign” asks, in the order it asks it. */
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
        { name: 'audience', label: 'For', type: 'text', required: true },
      ],
    },
  },
  {
    name: 'The details',
    schema: {
      fields: [
        {
          name: 'goal',
          label: 'Goal',
          type: 'choice',
          required: true,
          options: [...CAMPAIGN_GOAL_OPTIONS],
        },
        {
          name: 'placement',
          label: 'Shown',
          type: 'choice',
          required: true,
          options: [...CAMPAIGN_PLACEMENT_OPTIONS],
        },
      ],
    },
  },
  {
    name: 'Money and dates',
    schema: {
      fields: [
        { name: 'budget', label: 'Budget', type: 'number', min: 0 },
        { name: 'startsAt', label: 'Starts', type: 'date', required: true },
        { name: 'endsAt', label: 'Ends', type: 'date' },
      ],
    },
  },
];
