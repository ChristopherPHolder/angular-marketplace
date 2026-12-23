import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Report missing parts” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Report missing parts',
    schema: {
      fields: [
        {
          name: 'rentalNumberPart',
          label: 'Rental number for the part',
          type: 'text',
          required: true,
        },
        {
          name: 'missing',
          label: 'What is missing?',
          type: 'text',
          required: true,
        },
        {
          name: 'canAssetStill',
          label: 'Can the asset still be rented?',
          type: 'choice',
          options: toOptions(['Yes', 'No', 'Only partly']),
        },
      ],
    },
  },
];
