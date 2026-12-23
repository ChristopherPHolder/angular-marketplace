import { FormStep } from '@marketplace/core/forms/util';

/** What “Add commentary” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Add commentary',
    schema: {
      fields: [
        {
          name: 'packTitle',
          label: 'Pack title',
          type: 'text',
          required: true,
        },
        { name: 'section', label: 'Section', type: 'text', required: true },
        { name: 'text', label: 'Text', type: 'long-text', required: true },
      ],
    },
  },
];
