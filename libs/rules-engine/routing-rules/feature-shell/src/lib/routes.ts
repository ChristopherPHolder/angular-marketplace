import { toOptions } from '@marketplace/core/forms/util';
import { CASE_VIEWS } from '@marketplace/entities/case/ui';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { RoutingRulesStore } from '@marketplace/rules-engine/routing-rules/data-access';
import { BUSINESS_RULE_VIEWS } from '@marketplace/entities/business-rule/ui';

/** Which team gets which case. */
export const routes = pagesOf(
  {
    domain: 'rules-engine/routing-rules',
    access: 'permission',
    store: RoutingRulesStore,
    views: BUSINESS_RULE_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'routing-rules',
      title: 'Routing rules',
      intro: 'How new cases find their desk.',
    },
    {
      page: 'detail',
      name: 'routing-rule',
      title: 'Routing rule',
    },
    {
      page: 'ask',
      name: 'write-a-routing-rule',
      title: 'Write a routing rule',
      intro: 'Send each case to people who can solve it.',
      submit: 'Save the rule',
      done: 'New cases follow it at once.',
      about: 'case',
      steps: [
        {
          name: 'Match',
          schema: {
            fields: [
              {
                name: 'topic',
                label: 'Topic',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Account',
                  'Order',
                  'Payment',
                  'Listing',
                  'Other',
                ]),
              },
              {
                name: 'priority',
                label: 'Priority',
                type: 'choice',
                options: toOptions(['Low', 'Normal', 'Urgent']),
              },
            ],
          },
        },
        {
          name: 'Send',
          schema: {
            fields: [
              { name: 'team', label: 'Team', type: 'text', required: true },
              {
                name: 'orderAmongRules',
                label: 'Order among rules',
                type: 'number',
                min: 1,
                max: 100,
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'routing-balance',
      title: 'Routing balance',
      intro: 'Which queues are full and which sit idle.',
      views: CASE_VIEWS,
      all: 'cases',
    },
    {
      page: 'settings',
      name: 'set-a-fallback-queue',
      title: 'Set a fallback queue',
      intro: 'Nothing should be left without a desk.',
      submit: 'Save the queue',
      done: 'Cases no rule matches go there now.',
      steps: [
        {
          name: 'Fallback',
          schema: {
            fields: [
              {
                name: 'teamUnmatchedCases',
                label: 'Team for unmatched cases',
                type: 'text',
                required: true,
              },
              {
                name: 'alertAfterHours',
                label: 'Alert after hours waiting',
                type: 'number',
                required: true,
                min: 1,
                max: 72,
              },
              { name: 'alertLead', label: 'Alert the lead', type: 'yes-no' },
            ],
          },
        },
      ],
    },
  ],
);
