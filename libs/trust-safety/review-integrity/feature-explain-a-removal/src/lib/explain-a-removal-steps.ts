import { FormStep } from '@marketplace/core/forms/util';

/** What “Explain a removal” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'To whom',
    schema: {
      fields: [
        {
          name: 'reviewReference',
          label: 'Review reference',
          type: 'text',
          required: true,
        },
        {
          name: 'authorEMail',
          label: 'Author e-mail',
          type: 'email',
          required: true,
        },
      ],
    },
  },
  {
    name: 'Explanation',
    schema: {
      fields: [
        {
          name: 'plainWords',
          label: 'In plain words',
          type: 'long-text',
          required: true,
        },
        {
          name: 'offerEditRepost',
          label: 'Offer to edit and repost',
          type: 'yes-no',
        },
      ],
    },
  },
];
