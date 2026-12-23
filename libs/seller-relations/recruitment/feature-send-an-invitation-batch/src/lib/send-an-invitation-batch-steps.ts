import { FormStep } from '@marketplace/core/forms/util';

/** What “Send an invitation batch” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Who',
    schema: {
      fields: [
        {
          name: 'prospectListNumbers',
          label: 'Prospect list or numbers',
          type: 'long-text',
          required: true,
        },
        { name: 'categoryFocus', label: 'Category focus', type: 'text' },
      ],
    },
  },
  {
    name: 'Message',
    schema: {
      fields: [
        { name: 'subject', label: 'Subject', type: 'text', required: true },
        {
          name: 'textInvitation',
          label: 'Text of the invitation',
          type: 'long-text',
          required: true,
        },
        { name: 'offerFeeWaiver', label: 'Offer a fee waiver', type: 'yes-no' },
      ],
    },
  },
];
