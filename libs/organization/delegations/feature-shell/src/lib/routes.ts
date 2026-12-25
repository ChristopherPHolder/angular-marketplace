import { APPROVAL_RULE_VIEWS } from '@marketplace/entities/approval-rule/ui';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { DelegationsStore } from '@marketplace/organization/delegations/data-access';
import { USER_VIEWS } from '@marketplace/entities/user/ui';

/** Who approves while somebody is away. */
export const routes = pagesOf(
  {
    domain: 'organization/delegations',
    access: 'signed-in',
    store: DelegationsStore,
    views: USER_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'delegations',
      title: 'Delegations',
      intro: 'Current and planned stand-ins.',
      views: APPROVAL_RULE_VIEWS,
      all: 'approvalRules',
    },
    {
      page: 'detail',
      name: 'delegation',
      title: 'Delegation',
    },
    {
      page: 'ask',
      name: 'hand-over-approvals',
      title: 'Hand over approvals',
      intro: 'Choose who approves in your place.',
      submit: 'Hand them over',
      done: 'Your stand-in is set and told.',
      about: 'user',
      steps: [
        {
          name: 'Cover',
          schema: {
            fields: [
              {
                name: 'stand',
                label: 'Stand-in',
                type: 'text',
                required: true,
              },
              {
                name: 'firstDay',
                label: 'First day',
                type: 'date',
                required: true,
              },
              {
                name: 'lastDay',
                label: 'Last day',
                type: 'date',
                required: true,
              },
              {
                name: 'highestAmountThey',
                label: 'Highest amount they may approve',
                type: 'number',
                min: 0,
                max: 10000000,
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'delegation-calendar',
      title: 'Delegation calendar',
      intro: 'Who covers for whom over the coming weeks.',
      notes: [
        {
          heading: 'Overlap',
          text: 'Avoid two approvers of one team being away without cover.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'end-a-delegation',
      title: 'End a delegation',
      intro: 'Back early? Take your approvals back.',
      submit: 'End it',
      done: 'Ended. Approvals come to you again.',
      about: 'user',
      steps: [
        {
          name: 'End',
          schema: {
            fields: [
              {
                name: 'stand',
                label: 'Stand-in',
                type: 'text',
                required: true,
              },
              {
                name: 'lastDayCover',
                label: 'Last day of cover',
                type: 'date',
                required: true,
              },
              { name: 'tellThem', label: 'Tell them', type: 'yes-no' },
            ],
          },
        },
      ],
    },
  ],
);
