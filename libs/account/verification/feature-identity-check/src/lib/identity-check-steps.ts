import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Identity check” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'You',
    schema: {
      fields: [
        {
          name: 'fullName',
          label: 'Full name',
          type: 'text',
          required: true,
          autocomplete: 'name',
        },
        {
          name: 'dayBirth',
          label: 'Day of birth',
          type: 'date',
          required: true,
        },
        {
          name: 'kindPaper',
          label: 'Kind of paper',
          type: 'choice',
          required: true,
          options: toOptions(['Identity card', 'Passport', 'Driving licence']),
        },
      ],
    },
  },
  {
    name: 'The pictures',
    schema: {
      fields: [
        {
          name: 'linkFront',
          label: 'Link to the front',
          type: 'link',
          required: true,
        },
        { name: 'linkBack', label: 'Link to the back', type: 'link' },
        {
          name: 'pictureShowsMe',
          label: 'The picture shows me today',
          type: 'yes-no',
        },
      ],
    },
  },
];
