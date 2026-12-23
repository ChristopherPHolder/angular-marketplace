import { FormStep } from '@marketplace/core/forms/util';

/** What “Expire points in bulk” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Which',
    schema: {
      fields: [
        {
          name: 'earnedBefore',
          label: 'Earned before',
          type: 'date',
          required: true,
        },
        { name: 'lapse', label: 'Lapse on', type: 'date', required: true },
      ],
    },
  },
  {
    name: 'Care',
    schema: {
      fields: [
        {
          name: 'daysWarning',
          label: 'Days of warning',
          type: 'number',
          min: 0,
          max: 90,
        },
        {
          name: 'skipMembersActive',
          label: 'Skip members active this month',
          type: 'yes-no',
        },
      ],
    },
  },
];
