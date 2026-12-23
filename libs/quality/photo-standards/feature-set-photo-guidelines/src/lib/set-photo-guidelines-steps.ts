import { FormStep } from '@marketplace/core/forms/util';

/** What “Set photo guidelines” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Set photo guidelines',
    schema: {
      fields: [
        {
          name: 'smallestWidthPixels',
          label: 'Smallest width in pixels',
          type: 'number',
          min: 300,
          max: 8000,
        },
        {
          name: 'plainBackgroundRequired',
          label: 'Plain background required',
          type: 'yes-no',
        },
        {
          name: 'picturesPerListing',
          label: 'Pictures per listing',
          type: 'number',
          min: 1,
          max: 20,
        },
      ],
    },
  },
];
