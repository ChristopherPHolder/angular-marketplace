import { BUSINESS_RULE_VIEWS } from '@marketplace/entities/business-rule/ui';
import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { RuleLibraryStore } from '@marketplace/rules-engine/rule-library/data-access';
import { APP_VIEWS } from '@marketplace/entities/app/ui';

/** Rule patterns others already got right. */
export const routes = pagesOf(
  {
    domain: 'rules-engine/rule-library',
    access: 'permission',
    store: RuleLibraryStore,
    views: APP_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'rule-templates',
      title: 'Rule templates',
      intro: 'Ready-made rules to start from.',
      views: BUSINESS_RULE_VIEWS,
      all: 'businessRules',
    },
    {
      page: 'detail',
      name: 'rule-template',
      title: 'Rule template',
    },
    {
      page: 'ask',
      name: 'publish-a-rule-template',
      title: 'Publish a rule template',
      intro: 'Share a rule that proved itself.',
      submit: 'Publish',
      done: 'The template is in the library after a check.',
      steps: [
        {
          name: 'Template',
          schema: {
            fields: [
              {
                name: 'name',
                label: 'Name',
                type: 'text',
                required: true,
                autocomplete: 'name',
              },
              {
                name: 'takenFromRule',
                label: 'Taken from rule set',
                type: 'text',
                required: true,
              },
            ],
          },
        },
        {
          name: 'Help',
          schema: {
            fields: [
              {
                name: 'solves',
                label: 'What it solves',
                type: 'long-text',
                required: true,
              },
              {
                name: 'category',
                label: 'Category',
                type: 'choice',
                required: true,
                options: toOptions(['Pricing', 'Fraud', 'Delivery', 'Service']),
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'template-adoption',
      title: 'Template adoption',
      intro: 'Which templates are used, and which gather dust.',
    },
    {
      page: 'ask',
      name: 'use-a-template',
      title: 'Use a template',
      intro: 'Fill in the blanks and have a working rule.',
      submit: 'Start from it',
      done: 'A draft rule set is ready for you.',
      steps: [
        {
          name: 'Use',
          schema: {
            fields: [
              {
                name: 'templateName',
                label: 'Template name',
                type: 'text',
                required: true,
              },
              {
                name: 'newRuleSet',
                label: 'New rule set name',
                type: 'text',
                required: true,
              },
            ],
          },
        },
        {
          name: 'Blanks',
          schema: {
            fields: [
              {
                name: 'thresholdValue',
                label: 'Threshold value',
                type: 'number',
                min: 0,
                max: 1000000,
              },
              { name: 'market', label: 'Market', type: 'text' },
            ],
          },
        },
      ],
    },
  ],
);
