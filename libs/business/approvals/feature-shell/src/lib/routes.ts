import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { ApprovalsStore } from '@marketplace/business/approvals/data-access';
import { REQUISITION_VIEWS } from '@marketplace/entities/requisition/ui';

/** Saying yes or no to purchases. */
export const routes = pagesOf(
  {
    domain: 'business/approvals',
    access: 'signed-in',
    store: ApprovalsStore,
    views: REQUISITION_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'requests-to-approve',
      title: 'Requests to approve',
      intro: 'What waits for your yes.',
      always: { status: 'waiting' },
    },
    {
      page: 'settings',
      name: 'approval-rules',
      title: 'Approval rules',
      intro: 'Who has to agree, and above which amount.',
      submit: 'Save the rules',
      done: 'Saved. New requests follow them.',
      steps: [
        {
          name: 'Amounts',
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
            ],
          },
        },
        {
          name: 'Who',
          schema: {
            fields: [
              {
                name: 'firstApprover',
                label: 'First approver',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Team lead',
                  'Cost center owner',
                  'Manager',
                ]),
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
      ],
    },
  ],
);
