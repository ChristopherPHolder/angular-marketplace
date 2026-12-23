import { FormStep } from '@marketplace/core/forms/util';

/** What “Invite bidders to compete” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Invite bidders to compete',
    schema: {
      fields: [
        {
          name: 'auctionName',
          label: 'Auction name',
          type: 'text',
          required: true,
        },
        {
          name: 'supplierEMail',
          label: 'Supplier e-mail addresses',
          type: 'long-text',
          required: true,
        },
        {
          name: 'requireAcceptedRules',
          label: 'Require accepted rules',
          type: 'yes-no',
        },
      ],
    },
  },
];
