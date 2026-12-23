import { FormStep } from '@marketplace/core/forms/util';

/** What “Add a webhook” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Add a webhook',
    schema: {
      fields: [
        {
          name: 'name',
          label: 'Name',
          type: 'text',
          required: true,
          autocomplete: 'name',
        },
        { name: 'address', label: 'Address', type: 'text', required: true },
        { name: 'topics', label: 'When', type: 'text' },
      ],
    },
  },
];
