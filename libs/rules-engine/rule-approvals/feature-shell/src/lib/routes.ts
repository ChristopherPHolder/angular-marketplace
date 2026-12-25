import { BUSINESS_RULE_VIEWS } from '@marketplace/entities/business-rule/ui';
import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { RuleApprovalsStore } from '@marketplace/rules-engine/rule-approvals/data-access';
import { APPROVAL_RULE_VIEWS } from '@marketplace/entities/approval-rule/ui';

/** A second pair of eyes before a rule takes effect. */
export const routes = pagesOf(
  {
    domain: 'rules-engine/rule-approvals',
    access: 'permission',
    store: RuleApprovalsStore,
    views: APPROVAL_RULE_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'rules-awaiting-approval',
      title: 'Rules awaiting approval',
      intro: 'Changes waiting for somebody to say yes.',
      views: BUSINESS_RULE_VIEWS,
      all: 'businessRules',
    },
    {
      page: 'detail',
      name: 'change-review',
      title: 'Change review',
      views: BUSINESS_RULE_VIEWS,
      one: 'businessRule',
      all: 'businessRules',
    },
    {
      page: 'ask',
      name: 'submit-a-rule-change',
      title: 'Submit a rule change',
      intro: 'Explain the change, so the reviewer doesn’t have to guess.',
      submit: 'Send for review',
      done: 'A reviewer has been asked.',
      steps: [
        {
          name: 'Change',
          schema: {
            fields: [
              {
                name: 'ruleSet',
                label: 'Rule set',
                type: 'text',
                required: true,
              },
              {
                name: 'changes',
                label: 'What changes',
                type: 'long-text',
                required: true,
              },
            ],
          },
        },
        {
          name: 'Risk',
          schema: {
            fields: [
              {
                name: 'risky',
                label: 'How risky',
                type: 'choice',
                required: true,
                options: toOptions(['Low', 'Medium', 'High']),
              },
              { name: 'neededBy', label: 'Needed by', type: 'date' },
              { name: 'reviewer', label: 'Reviewer', type: 'text' },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'review-throughput',
      title: 'Review throughput',
      intro: 'How long changes wait, and where they get stuck.',
    },
    {
      page: 'ask',
      name: 'comment-on-a-rule',
      title: 'Comment on a rule',
      intro: 'Ask or warn, without changing anything.',
      submit: 'Post the comment',
      done: 'Your comment is attached to the rule.',
      steps: [
        {
          name: 'Comment',
          schema: {
            fields: [
              { name: 'rule', label: 'Rule', type: 'text', required: true },
              {
                name: 'comment',
                label: 'Your comment',
                type: 'long-text',
                required: true,
              },
              {
                name: 'blocksRelease',
                label: 'Blocks the release',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
  ],
);
