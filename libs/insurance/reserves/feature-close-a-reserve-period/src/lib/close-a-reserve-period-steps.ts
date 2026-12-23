import { FormStep } from '@marketplace/core/forms/util';

/** What “Close a reserve period” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Close a reserve period',
    schema: {
      fields: [
        { name: 'ends', label: 'Ends on', type: 'date', required: true },
        {
          name: 'checkedBy',
          label: 'Checked by',
          type: 'text',
          required: true,
        },
        {
          name: 'allLargeClaims',
          label: 'All large claims reviewed',
          type: 'yes-no',
        },
      ],
    },
  },
];
