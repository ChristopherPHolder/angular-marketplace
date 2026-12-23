import { FormStep } from '@marketplace/core/forms/util';

/** What “Take part” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Take part',
    schema: {
      fields: [
        { name: 'name', label: 'Your name', type: 'text', required: true },
        { name: 'email', label: 'Your email', type: 'email', required: true },
        {
          name: 'whyShouldBe',
          label: 'Why should it be you?',
          type: 'long-text',
        },
        {
          name: 'iHaveRead',
          label: 'I have read the rules',
          type: 'yes-no',
          required: true,
        },
      ],
    },
  },
];
