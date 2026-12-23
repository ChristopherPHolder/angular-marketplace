import { FormStep } from '@marketplace/core/forms/util';

/** What “Ask about a figure” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Ask about a figure',
    schema: {
      fields: [
        {
          name: 'reportName',
          label: 'Report name',
          type: 'text',
          required: true,
        },
        { name: 'figure', label: 'Figure', type: 'text', required: true },
        {
          name: 'wantKnow',
          label: 'What you want to know',
          type: 'long-text',
          required: true,
        },
      ],
    },
  },
];
