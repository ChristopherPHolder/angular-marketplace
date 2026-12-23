import { FormStep } from '@marketplace/core/forms/util';

/** What “Add a value translation” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Add a value translation',
    schema: {
      fields: [
        { name: 'field', label: 'Field', type: 'text', required: true },
        {
          name: 'theirValue',
          label: 'Their value',
          type: 'text',
          required: true,
        },
        { name: 'ourValue', label: 'Our value', type: 'text', required: true },
      ],
    },
  },
];
