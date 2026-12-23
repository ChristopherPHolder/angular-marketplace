import { FormStep } from '@marketplace/core/forms/util';

/** What “Set referral terms” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Set referral terms',
    schema: {
      fields: [
        {
          name: 'pointsOneInviting',
          label: 'Points for the one inviting',
          type: 'number',
          required: true,
          min: 0,
          max: 100000,
        },
        {
          name: 'voucherFriend',
          label: 'Voucher for the friend',
          type: 'number',
          min: 0,
          max: 1000,
        },
        {
          name: 'friendsFirstOrder',
          label: 'Friend’s first order at least',
          type: 'number',
          min: 0,
          max: 10000,
        },
        {
          name: 'daysQualify',
          label: 'Days to qualify',
          type: 'number',
          required: true,
          min: 1,
          max: 365,
        },
      ],
    },
  },
];
