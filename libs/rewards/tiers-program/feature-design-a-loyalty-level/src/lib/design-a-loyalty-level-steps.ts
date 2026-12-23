import { FormStep } from '@marketplace/core/forms/util';

/** What “Design a loyalty level” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Level',
    schema: {
      fields: [
        {
          name: 'nameLevel',
          label: 'Name of the level',
          type: 'text',
          required: true,
        },
        {
          name: 'pointsNeededYear',
          label: 'Points needed in a year',
          type: 'number',
          required: true,
          min: 0,
          max: 1000000,
        },
      ],
    },
  },
  {
    name: 'Benefits',
    schema: {
      fields: [
        {
          name: 'membersGet',
          label: 'What members get',
          type: 'long-text',
          required: true,
        },
        { name: 'freeDelivery', label: 'Free delivery', type: 'yes-no' },
      ],
    },
  },
];
