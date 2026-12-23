import { FormStep } from '@marketplace/core/forms/util';

/** What “Merge reasons” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Merge reasons',
    schema: {
      fields: [
        {
          name: 'reasonKeep',
          label: 'Reason to keep',
          type: 'text',
          required: true,
        },
        {
          name: 'reasonRemove',
          label: 'Reason to remove',
          type: 'text',
          required: true,
        },
        {
          name: 'keepOldWording',
          label: 'Keep the old wording as a note',
          type: 'yes-no',
        },
      ],
    },
  },
];
