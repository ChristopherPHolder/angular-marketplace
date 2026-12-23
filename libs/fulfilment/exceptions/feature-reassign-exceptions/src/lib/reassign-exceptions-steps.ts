import { FormStep } from '@marketplace/core/forms/util';

/** What “Reassign exceptions” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Reassign exceptions',
    schema: {
      fields: [
        {
          name: 'fromPerson',
          label: 'From person',
          type: 'text',
          required: true,
        },
        { name: 'person', label: 'To person', type: 'text', required: true },
        { name: 'onlyUrgentOnes', label: 'Only urgent ones', type: 'yes-no' },
      ],
    },
  },
];
