import { FormStep } from '@marketplace/core/forms/util';

/** What “Subscribe to events” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Subscribe to events',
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
