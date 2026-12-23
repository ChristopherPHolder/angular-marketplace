import { FormStep } from '@marketplace/core/forms/util';

/** What “Map sign-on claims” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Map sign-on claims',
    schema: {
      fields: [
        {
          name: 'providerName',
          label: 'Provider name',
          type: 'text',
          required: true,
        },
        {
          name: 'claimEMail',
          label: 'Claim for the e-mail',
          type: 'text',
          required: true,
        },
        {
          name: 'claimName',
          label: 'Claim for the name',
          type: 'text',
          required: true,
        },
        { name: 'claimGroups', label: 'Claim for groups', type: 'text' },
      ],
    },
  },
];
