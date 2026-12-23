import { FormStep } from '@marketplace/core/forms/util';

/** What “Attach site photos” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Attach site photos',
    schema: {
      fields: [
        {
          name: 'surveyReference',
          label: 'Survey reference',
          type: 'text',
          required: true,
        },
        {
          name: 'linkPictures',
          label: 'Link to the pictures',
          type: 'link',
          required: true,
        },
        { name: 'theyShow', label: 'What they show', type: 'text' },
      ],
    },
  },
];
