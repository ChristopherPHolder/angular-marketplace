import { FormStep } from '@marketplace/core/forms/util';

/** What “Report a lost badge” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Report a lost badge',
    schema: {
      fields: [
        {
          name: 'numberBadge',
          label: 'Number on the badge',
          type: 'text',
          required: true,
        },
        { name: 'lastSeen', label: 'Last seen', type: 'date' },
        {
          name: 'whereMayHave',
          label: 'Where you may have lost it',
          type: 'text',
        },
      ],
    },
  },
];
