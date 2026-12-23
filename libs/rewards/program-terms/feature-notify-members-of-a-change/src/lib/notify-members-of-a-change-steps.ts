import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Notify members of a change” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Notice',
    schema: {
      fields: [
        {
          name: 'termsTitle',
          label: 'Terms title',
          type: 'text',
          required: true,
        },
        {
          name: 'different',
          label: 'What is different',
          type: 'long-text',
          required: true,
        },
      ],
    },
  },
  {
    name: 'Sending',
    schema: {
      fields: [
        {
          name: 'send',
          label: 'Send to',
          type: 'choice',
          required: true,
          options: toOptions([
            'All members',
            'Active this year',
            'Those who haven’t accepted',
          ]),
        },
        { name: 'alsoByE', label: 'Also by e-mail', type: 'yes-no' },
      ],
    },
  },
];
