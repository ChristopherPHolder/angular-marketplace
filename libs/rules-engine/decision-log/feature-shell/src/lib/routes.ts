import { BUSINESS_RULE_VIEWS } from '@marketplace/entities/business-rule/ui';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { DecisionLogStore } from '@marketplace/rules-engine/decision-log/data-access';
import { REPORT_VIEWS } from '@marketplace/entities/report/ui';

/** What the rules decided, and why. */
export const routes = pagesOf(
  {
    domain: 'rules-engine/decision-log',
    access: 'permission',
    store: DecisionLogStore,
    views: REPORT_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'decisions',
      title: 'Decisions',
      intro: 'Every decision, newest first.',
    },
    {
      page: 'detail',
      name: 'decision-trace',
      title: 'Decision trace',
    },
    {
      page: 'ask',
      name: 'flag-a-wrong-decision',
      title: 'Flag a wrong decision',
      intro: 'Say when the machine got it wrong.',
      submit: 'Flag it',
      done: 'Somebody will look and answer.',
      steps: [
        {
          name: 'Decision',
          schema: {
            fields: [
              {
                name: 'decisionNumber',
                label: 'Decision number',
                type: 'text',
                required: true,
              },
              {
                name: 'shouldHaveHappened',
                label: 'What should have happened',
                type: 'long-text',
                required: true,
              },
              {
                name: 'customerAffected',
                label: 'A customer is affected',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'decision-volume',
      title: 'Decision volume',
      intro: 'How many decisions each set makes in a day.',
      views: BUSINESS_RULE_VIEWS,
      all: 'businessRules',
    },
    {
      page: 'settings',
      name: 'set-trace-retention',
      title: 'Set trace retention',
      intro: 'Keep records long enough to explain, and no longer.',
      submit: 'Save',
      done: 'Traces are kept as you set.',
      steps: [
        {
          name: 'Keep',
          schema: {
            fields: [
              {
                name: 'keepFullTraces',
                label: 'Keep full traces for days',
                type: 'number',
                required: true,
                min: 7,
                max: 3650,
              },
              {
                name: 'keepSummariesMonths',
                label: 'Keep summaries for months',
                type: 'number',
                required: true,
                min: 1,
                max: 120,
              },
            ],
          },
        },
        {
          name: 'Privacy',
          schema: {
            fields: [
              {
                name: 'blankPersonalFacts',
                label: 'Blank personal facts after the first period',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
  ],
);
