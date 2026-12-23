import { FormStep } from '@marketplace/core/forms/util';

/** What “Extend a rental” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Extend a rental',
    schema: {
      fields: [
        {
          name: 'rentalNumber',
          label: 'Rental number',
          type: 'text',
          required: true,
        },
        {
          name: 'newLastDay',
          label: 'New last day',
          type: 'date',
          required: true,
        },
        {
          name: 'whyNeedLonger',
          label: 'Why you need it longer',
          type: 'long-text',
        },
      ],
    },
  },
];
