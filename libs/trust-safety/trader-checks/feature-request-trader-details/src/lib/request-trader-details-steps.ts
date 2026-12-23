import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Request trader details” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Request',
    schema: {
      fields: [
        {
          name: 'sellerNumber',
          label: 'Seller number',
          type: 'text',
          required: true,
        },
        {
          name: 'missingDetails',
          label: 'Missing details',
          type: 'choices',
          required: true,
          options: toOptions([
            'Legal name',
            'Registration number',
            'Address',
            'Identity document',
            'Bank account',
          ]),
        },
      ],
    },
  },
  {
    name: 'Deadline',
    schema: {
      fields: [
        { name: 'answerBy', label: 'Answer by', type: 'date', required: true },
        { name: 'noteSeller', label: 'Note to the seller', type: 'long-text' },
      ],
    },
  },
];
