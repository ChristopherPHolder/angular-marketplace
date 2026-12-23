import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Exclude members” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Exclude members',
    schema: {
      fields: [
        {
          name: 'memberEMail',
          label: 'Member e-mail',
          type: 'text',
          required: true,
        },
        {
          name: 'whichOccasion',
          label: 'Which occasion',
          type: 'choice',
          options: toOptions(['All', 'Birthday', 'Anniversaries']),
        },
        {
          name: 'askedByMember',
          label: 'Asked for by the member',
          type: 'yes-no',
        },
      ],
    },
  },
];
