import { FormStep } from '@marketplace/core/forms/util';

/** What “Schedule a launch” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Launch',
    schema: {
      fields: [
        {
          name: 'nameLaunch',
          label: 'Name of the launch',
          type: 'text',
          required: true,
        },
        { name: 'day', label: 'Day', type: 'date', required: true },
        { name: 'timeDay', label: 'Time of day', type: 'text', required: true },
      ],
    },
  },
  {
    name: 'Goods',
    schema: {
      fields: [
        {
          name: 'listingNumbers',
          label: 'Listing numbers',
          type: 'long-text',
          required: true,
        },
        {
          name: 'limitPerShopper',
          label: 'Limit per shopper',
          type: 'number',
          min: 1,
          max: 20,
        },
      ],
    },
  },
];
