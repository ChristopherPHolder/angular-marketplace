import { FormStep } from '@marketplace/core/forms/util';

/** What “Add a reward partner” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Partner',
    schema: {
      fields: [
        { name: 'firmName', label: 'Firm name', type: 'text', required: true },
        {
          name: 'contactEMail',
          label: 'Contact e-mail',
          type: 'text',
          required: true,
        },
      ],
    },
  },
  {
    name: 'Terms',
    schema: {
      fields: [
        {
          name: 'ourPointsPer',
          label: 'Our points per partner point',
          type: 'number',
          min: 0,
          max: 100,
        },
        {
          name: 'theyCanIssue',
          label: 'They can issue points',
          type: 'yes-no',
        },
        { name: 'start', label: 'Start', type: 'date' },
      ],
    },
  },
];
