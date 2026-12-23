import { FormStep } from '@marketplace/core/forms/util';

/** What “Forget a visitor” asks, in the order it asks it. */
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
        { name: 'asked', label: 'Asked on', type: 'date', required: true },
      ],
    },
  },
  {
    name: 'Scope',
    schema: {
      fields: [
        {
          name: 'alsoEraseOrder',
          label: 'Also erase order history where the law allows',
          type: 'yes-no',
        },
        { name: 'note', label: 'Note', type: 'long-text' },
      ],
    },
  },
];
