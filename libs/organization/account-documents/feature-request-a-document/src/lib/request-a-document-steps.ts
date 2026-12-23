import { FormStep } from '@marketplace/core/forms/util';

/** What “Request a document” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Request a document',
    schema: {
      fields: [
        {
          name: 'whichDocument',
          label: 'Which document?',
          type: 'text',
          required: true,
        },
        { name: 'neededBy', label: 'Needed by', type: 'date' },
        { name: 'why', label: 'Why?', type: 'long-text' },
      ],
    },
  },
];
