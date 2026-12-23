import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Approval rules” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Approval rules',
    schema: {
      fields: [
        {
          name: 'noApprovalBelow',
          label: 'No approval below',
          type: 'number',
          min: 0,
          max: 100000,
        },
        {
          name: 'twoPeopleAbove',
          label: 'Two people above',
          type: 'number',
          min: 0,
          max: 1000000,
        },
        {
          name: 'firstApprover',
          label: 'First approver',
          type: 'choice',
          required: true,
          options: toOptions(['Team lead', 'Cost center owner', 'Manager']),
        },
        {
          name: 'remindAfterDays',
          label: 'Remind after days',
          type: 'number',
          min: 1,
          max: 30,
        },
        {
          name: 'nobodyApprovesTheir',
          label: 'Nobody approves their own request',
          type: 'yes-no',
        },
      ],
    },
  },
];
