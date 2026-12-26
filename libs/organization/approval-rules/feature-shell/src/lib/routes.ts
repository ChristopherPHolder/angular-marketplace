import { USER_VIEWS } from '@marketplace/entities/user/ui';
import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { ApprovalRulesStore } from '@marketplace/organization/approval-rules/data-access';
import { APPROVAL_RULE_VIEWS } from '@marketplace/entities/approval-rule/ui';

/** Who must agree before money is spent. */
export const routes = pagesOf(
  {
    domain: 'organization/approval-rules',
    access: 'signed-in',
    store: ApprovalRulesStore,
    views: APPROVAL_RULE_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'approval-rules',
      title: 'Approval rules',
      intro: 'Every rule, what it covers and who approves.',
    },
    {
      page: 'detail',
      name: 'approval-rule',
      title: 'Approval rule',
    },
    {
      page: 'create',
      name: 'write-an-approval-rule',
      title: 'Write an approval rule',
      intro: 'Say when somebody has to agree, and who.',
      submit: 'Save the rule',
      done: 'The rule applies to new requests.',
    },
    {
      page: 'overview',
      name: 'approval-paths',
      title: 'Approval paths',
      intro: 'The people a request passes on its way.',
      views: USER_VIEWS,
      all: 'users',
      notes: [
        {
          heading: 'Short paths',
          text: 'Two approvals are usually enough for everyday spend.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'test-an-approval-rule',
      title: 'Test an approval rule',
      intro: 'Try a made-up purchase before real ones depend on the rule.',
      submit: 'Run the test',
      done: 'This is who would approve.',
      about: 'user',
      steps: [
        {
          name: 'Purchase',
          schema: {
            fields: [
              {
                name: 'amount',
                label: 'Amount',
                type: 'number',
                required: true,
                min: 0,
                max: 10000000,
              },
              { name: 'unit', label: 'Unit', type: 'text', required: true },
              {
                name: 'category',
                label: 'Category',
                type: 'choice',
                options: toOptions(['Goods', 'Services', 'Software', 'Travel']),
              },
            ],
          },
        },
      ],
    },
  ],
);
