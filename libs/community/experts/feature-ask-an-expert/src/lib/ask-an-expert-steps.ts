import { FormStep } from '@marketplace/core/forms/util';

/** What “Ask an expert” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Ask an expert',
    schema: {
      fields: [
        { name: 'text', label: 'Question', type: 'text', required: true },
      ],
    },
  },
];
