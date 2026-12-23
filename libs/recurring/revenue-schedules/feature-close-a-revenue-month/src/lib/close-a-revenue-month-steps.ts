import { FormStep } from '@marketplace/core/forms/util';

/** What “Close a revenue month” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Close a revenue month',
    schema: {
      fields: [
        {
          name: 'anyDayMonth',
          label: 'Any day in the month',
          type: 'date',
          required: true,
        },
        {
          name: 'allEntriesChecked',
          label: 'All entries checked',
          type: 'yes-no',
          required: true,
        },
      ],
    },
  },
];
