import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Honor a withdrawal” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Person',
    schema: {
      fields: [
        {
          name: 'eMail',
          label: 'E-mail',
          type: 'email',
          required: true,
          autocomplete: 'email',
        },
        {
          name: 'withdraws',
          label: 'Withdraws',
          type: 'choices',
          required: true,
          options: toOptions([
            'Personal suggestions',
            'Marketing messages',
            'Behaviour tracking',
          ]),
        },
      ],
    },
  },
  {
    name: 'Extra',
    schema: {
      fields: [
        {
          name: 'alsoDeleteCollected',
          label: 'Also delete collected data',
          type: 'yes-no',
        },
        {
          name: 'received',
          label: 'Received on',
          type: 'date',
          required: true,
        },
      ],
    },
  },
];
