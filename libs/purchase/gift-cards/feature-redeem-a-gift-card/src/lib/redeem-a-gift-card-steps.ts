import { FormStep } from '@marketplace/core/forms/util';

/** What “Redeem a gift card” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Redeem a gift card',
    schema: {
      fields: [
        { name: 'code', label: 'Code', type: 'text', required: true },
        {
          name: 'remindMeBefore',
          label: 'Remind me before it runs out',
          type: 'yes-no',
        },
      ],
    },
  },
];
