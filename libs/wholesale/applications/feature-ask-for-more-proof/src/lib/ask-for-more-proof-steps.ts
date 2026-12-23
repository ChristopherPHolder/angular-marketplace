import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Ask for more proof” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Request',
    schema: {
      fields: [
        {
          name: 'applicationNumber',
          label: 'Application number',
          type: 'text',
          required: true,
        },
        {
          name: 'weNeed',
          label: 'What we need',
          type: 'choices',
          required: true,
          options: toOptions([
            'Trade register extract',
            'Tax certificate',
            'Shop photos',
            'Bank reference',
          ]),
        },
      ],
    },
  },
  {
    name: 'Message',
    schema: {
      fields: [
        {
          name: 'explainWhy',
          label: 'Explain why',
          type: 'long-text',
          required: true,
        },
        { name: 'answerBy', label: 'Answer by', type: 'date' },
      ],
    },
  },
];
