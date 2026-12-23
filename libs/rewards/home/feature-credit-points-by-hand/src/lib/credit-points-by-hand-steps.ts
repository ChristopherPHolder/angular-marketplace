import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Credit points by hand” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Member',
    schema: {
      fields: [
        {
          name: 'memberEMail',
          label: 'Member e-mail',
          type: 'text',
          required: true,
        },
        {
          name: 'pointsAdd',
          label: 'Points to add',
          type: 'number',
          required: true,
          min: 1,
          max: 100000,
        },
      ],
    },
  },
  {
    name: 'Reason',
    schema: {
      fields: [
        {
          name: 'why',
          label: 'Why',
          type: 'choice',
          required: true,
          options: toOptions([
            'Missing purchase',
            'Apology',
            'Contest prize',
            'Correction',
          ]),
        },
        { name: 'note', label: 'Note', type: 'long-text' },
      ],
    },
  },
];
