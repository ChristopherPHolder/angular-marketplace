import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Plan next steps” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Plan next steps',
    schema: {
      fields: [
        { name: 'company', label: 'Company', type: 'text', required: true },
        {
          name: 'nextStep',
          label: 'Next step',
          type: 'choice',
          required: true,
          options: toOptions(['Call', 'Meeting', 'Demo', 'Send quote']),
        },
        { name: 'on', label: 'On', type: 'date', required: true },
        { name: 'notes', label: 'Notes', type: 'long-text' },
      ],
    },
  },
];
