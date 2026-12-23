import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Reissue certificates” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Reissue certificates',
    schema: {
      fields: [
        {
          name: 'coverNumbers',
          label: 'Cover numbers',
          type: 'long-text',
          required: true,
        },
        {
          name: 'why',
          label: 'Why',
          type: 'choice',
          required: true,
          options: toOptions(['Wrong name', 'New address', 'Changed terms']),
        },
        { name: 'voidOldOne', label: 'Void the old one', type: 'yes-no' },
      ],
    },
  },
];
