import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Audience vote” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Audience vote',
    schema: {
      fields: [
        {
          name: 'shouldComeNext',
          label: 'What should come next?',
          type: 'choice',
          required: true,
          options: toOptions([
            'A closer look',
            'The next offer',
            'Questions and answers',
          ]),
        },
        {
          name: 'tellHostSomething',
          label: 'Tell the host something',
          type: 'long-text',
        },
      ],
    },
  },
];
