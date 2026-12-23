import { FormStep } from '@marketplace/core/forms/util';

/** What “Merge two profiles” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Merge two profiles',
    schema: {
      fields: [
        {
          name: 'keepProfileE',
          label: 'Keep profile e-mail',
          type: 'email',
          required: true,
        },
        {
          name: 'mergeEMail',
          label: 'Merge in e-mail',
          type: 'email',
          required: true,
        },
        {
          name: 'knowSamePerson',
          label: 'How you know it is the same person',
          type: 'long-text',
          required: true,
        },
      ],
    },
  },
];
