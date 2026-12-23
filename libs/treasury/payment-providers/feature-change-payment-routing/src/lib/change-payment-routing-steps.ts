import { FormStep } from '@marketplace/core/forms/util';

/** What “Change payment routing” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Change payment routing',
    schema: {
      fields: [
        { name: 'primaryProvider', label: 'Primary provider', type: 'text' },
        { name: 'fallbackProvider', label: 'Fallback provider', type: 'text' },
        {
          name: 'switchWhenOne',
          label: 'Switch when one fails',
          type: 'yes-no',
        },
      ],
    },
  },
];
