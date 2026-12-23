import { FormStep } from '@marketplace/core/forms/util';

/** What “Write a greeting” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Write a greeting',
    schema: {
      fields: [
        { name: 'welcomeText', label: 'Welcome text', type: 'text' },
        {
          name: 'textWhileNobody',
          label: 'Text while nobody is free',
          type: 'text',
        },
        {
          name: 'askOrderNumber',
          label: 'Ask for the order number first',
          type: 'yes-no',
        },
      ],
    },
  },
];
