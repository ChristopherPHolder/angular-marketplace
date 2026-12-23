import { FormStep } from '@marketplace/core/forms/util';

/** What “Close a finding” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Close a finding',
    schema: {
      fields: [
        {
          name: 'findingNumber',
          label: 'Finding number',
          type: 'text',
          required: true,
        },
        {
          name: 'wasDone',
          label: 'What was done',
          type: 'long-text',
          required: true,
        },
        {
          name: 'checkedSite',
          label: 'Checked on site',
          type: 'yes-no',
          required: true,
        },
      ],
    },
  },
];
