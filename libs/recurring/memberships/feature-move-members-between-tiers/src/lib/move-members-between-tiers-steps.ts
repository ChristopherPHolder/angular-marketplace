import { FormStep } from '@marketplace/core/forms/util';

/** What “Move members between tiers” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Move members between tiers',
    schema: {
      fields: [
        { name: 'fromTier', label: 'From tier', type: 'text', required: true },
        { name: 'tier', label: 'To tier', type: 'text', required: true },
        {
          name: 'membersEMails',
          label: 'Members’ e-mails, one per line',
          type: 'long-text',
          required: true,
        },
        { name: 'tellThem', label: 'Tell them', type: 'yes-no' },
      ],
    },
  },
];
