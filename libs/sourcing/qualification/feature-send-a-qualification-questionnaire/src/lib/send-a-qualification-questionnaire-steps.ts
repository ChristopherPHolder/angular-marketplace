import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Send a qualification questionnaire” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Send a qualification questionnaire',
    schema: {
      fields: [
        { name: 'supplier', label: 'Supplier', type: 'text', required: true },
        {
          name: 'template',
          label: 'Template',
          type: 'choice',
          required: true,
          options: toOptions([
            'General',
            'Food safety',
            'Information security',
          ]),
        },
        { name: 'answerBy', label: 'Answer by', type: 'date', required: true },
      ],
    },
  },
];
