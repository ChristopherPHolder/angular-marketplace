import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Rule editor” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Rule editor',
    schema: {
      fields: [
        {
          name: 'thisHappens',
          label: 'This happens',
          type: 'choice',
          required: true,
          options: toOptions([
            'An order is placed',
            'A price drops',
            'A review is written',
            'A payout is sent',
          ]),
        },
        {
          name: 'tell',
          label: 'Tell',
          type: 'choice',
          required: true,
          options: toOptions(['The buyer', 'The seller', 'Both']),
        },
        {
          name: 'how',
          label: 'How',
          type: 'choices',
          required: true,
          options: toOptions(['Inbox', 'E-mail', 'Push', 'Text message']),
        },
        { name: 'words', label: 'Words', type: 'long-text', required: true },
      ],
    },
  },
];
