import { FormStep } from '@marketplace/core/forms/util';

/** What “Appoint a broker” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Broker',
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
    name: 'Scope',
    schema: {
      fields: [
        {
          name: 'countriesCovered',
          label: 'Countries covered',
          type: 'long-text',
          required: true,
        },
        { name: 'start', label: 'Start', type: 'date' },
        { name: 'signMandate', label: 'Sign the mandate', type: 'yes-no' },
      ],
    },
  },
];
