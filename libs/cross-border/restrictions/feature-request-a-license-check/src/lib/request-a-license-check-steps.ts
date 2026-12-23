import { FormStep } from '@marketplace/core/forms/util';

/** What “Request a license check” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Request a license check',
    schema: {
      fields: [
        {
          name: 'itemNumber',
          label: 'Item number',
          type: 'text',
          required: true,
        },
        {
          name: 'destination',
          label: 'Destination',
          type: 'text',
          required: true,
        },
        {
          name: 'knowAbout',
          label: 'What you know about it',
          type: 'long-text',
        },
      ],
    },
  },
];
