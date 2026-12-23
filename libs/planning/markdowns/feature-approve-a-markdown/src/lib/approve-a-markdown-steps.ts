import { FormStep } from '@marketplace/core/forms/util';

/** What “Approve a markdown” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Approve a markdown',
    schema: {
      fields: [
        {
          name: 'markdownPlanName',
          label: 'Markdown plan name',
          type: 'text',
          required: true,
        },
        { name: 'goesLive', label: 'Goes live', type: 'date', required: true },
        {
          name: 'remarksShops',
          label: 'Remarks for the shops',
          type: 'long-text',
        },
      ],
    },
  },
];
