import { FormStep } from '@marketplace/core/forms/util';

/** What “Report a fake” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Listing',
    schema: {
      fields: [
        {
          name: 'addressListing',
          label: 'Address of the listing',
          type: 'link',
          required: true,
        },
        {
          name: 'brandCopied',
          label: 'Brand copied',
          type: 'text',
          required: true,
        },
      ],
    },
  },
  {
    name: 'How you know',
    schema: {
      fields: [
        {
          name: 'givesAway',
          label: 'What gives it away',
          type: 'long-text',
          required: true,
        },
        { name: 'ownRights', label: 'You own the rights', type: 'yes-no' },
        {
          name: 'eMail',
          label: 'E-mail',
          type: 'email',
          required: true,
          autocomplete: 'email',
        },
      ],
    },
  },
];
