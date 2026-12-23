import { FormStep } from '@marketplace/core/forms/util';

/** What “Appeal a health issue” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Appeal a health issue',
    schema: {
      fields: [
        {
          name: 'issueReference',
          label: 'Issue reference',
          type: 'text',
          required: true,
        },
        {
          name: 'whyWrong',
          label: 'Why is it wrong?',
          type: 'long-text',
          required: true,
        },
        { name: 'proofLink', label: 'Proof link', type: 'link' },
      ],
    },
  },
];
