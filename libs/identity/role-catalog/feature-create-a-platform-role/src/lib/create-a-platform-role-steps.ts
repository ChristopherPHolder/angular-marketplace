import { FormStep } from '@marketplace/core/forms/util';

/** What “Create a platform role” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Create a platform role',
    schema: {
      fields: [
        {
          name: 'name',
          label: 'Name',
          type: 'text',
          required: true,
          autocomplete: 'name',
        },
        { name: 'description', label: 'What it is for', type: 'long-text' },
        { name: 'permissions', label: 'May', type: 'text' },
        { name: 'sensitive', label: 'Needs a second look', type: 'yes-no' },
      ],
    },
  },
];
