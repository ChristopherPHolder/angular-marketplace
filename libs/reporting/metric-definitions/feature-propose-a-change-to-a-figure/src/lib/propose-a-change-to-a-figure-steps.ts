import { FormStep } from '@marketplace/core/forms/util';

/** What “Propose a change to a figure” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Propose a change to a figure',
    schema: {
      fields: [
        {
          name: 'figureName',
          label: 'Figure name',
          type: 'text',
          required: true,
        },
        {
          name: 'newDefinition',
          label: 'New definition',
          type: 'long-text',
          required: true,
        },
        {
          name: 'fromWhichDate',
          label: 'From which date',
          type: 'date',
          required: true,
        },
      ],
    },
  },
];
