import { FormStep } from '@marketplace/core/forms/util';

/** What “Invite friends” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Invite friends',
    schema: {
      fields: [
        {
          name: 'theirEMail',
          label: 'Their e-mail addresses',
          type: 'long-text',
          required: true,
        },
        {
          name: 'fewWordsFrom',
          label: 'A few words from you',
          type: 'long-text',
        },
      ],
    },
  },
];
