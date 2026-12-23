import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Move a milestone” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Move a milestone',
    schema: {
      fields: [
        {
          name: 'milestoneName',
          label: 'Milestone name',
          type: 'text',
          required: true,
        },
        { name: 'newDate', label: 'New date', type: 'date', required: true },
        {
          name: 'causedChange',
          label: 'What caused the change?',
          type: 'choice',
          required: true,
          options: toOptions(['Scope', 'People', 'Supplier', 'Priority']),
        },
      ],
    },
  },
];
