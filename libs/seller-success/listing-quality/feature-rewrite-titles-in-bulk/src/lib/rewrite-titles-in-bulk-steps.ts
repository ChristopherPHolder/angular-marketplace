import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Rewrite titles in bulk” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Rewrite titles in bulk',
    schema: {
      fields: [
        {
          name: 'whichListings',
          label: 'Which listings?',
          type: 'choice',
          required: true,
          options: toOptions(['All live', 'Low scoring', 'One category']),
        },
        {
          name: 'titlePattern',
          label: 'Title pattern',
          type: 'text',
          required: true,
        },
        { name: 'keepBrandName', label: 'Keep the brand name', type: 'yes-no' },
      ],
    },
  },
];
