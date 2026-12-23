import { FormStep } from '@marketplace/core/forms/util';

/** What “Issue an authenticity card” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Issue an authenticity card',
    schema: {
      fields: [
        {
          name: 'genuineItem',
          label: 'Genuine item',
          type: 'text',
          required: true,
        },
        {
          name: 'nameExpert',
          label: 'Name of the expert',
          type: 'text',
          required: true,
        },
        {
          name: 'dateExamination',
          label: 'Date of examination',
          type: 'date',
          required: true,
        },
      ],
    },
  },
];
