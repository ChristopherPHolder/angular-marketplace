import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Test an email” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Test an email',
    schema: {
      fields: [
        { name: 'send', label: 'Send it to', type: 'email', required: true },
        {
          name: 'whichEmail',
          label: 'Which email',
          type: 'text',
          required: true,
        },
        {
          name: 'pretendReader',
          label: 'Pretend the reader is',
          type: 'choice',
          options: toOptions(['A new buyer', 'A regular', 'A seller']),
        },
      ],
    },
  },
];
