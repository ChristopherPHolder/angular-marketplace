import { FormStep } from '@marketplace/core/forms/util';

/** What “Tag shoppable spots” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Spot',
    schema: {
      fields: [
        {
          name: 'pictureNumber',
          label: 'Picture number',
          type: 'text',
          required: true,
        },
        {
          name: 'listingNumber',
          label: 'Listing number',
          type: 'text',
          required: true,
        },
      ],
    },
  },
  {
    name: 'Place',
    schema: {
      fields: [
        {
          name: 'fromLeftPercent',
          label: 'From the left in percent',
          type: 'number',
          required: true,
          min: 0,
          max: 100,
        },
        {
          name: 'fromTopPercent',
          label: 'From the top in percent',
          type: 'number',
          required: true,
          min: 0,
          max: 100,
        },
      ],
    },
  },
];
