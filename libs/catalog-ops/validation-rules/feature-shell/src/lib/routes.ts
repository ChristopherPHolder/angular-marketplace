import { CATEGORY_VIEWS } from '@marketplace/entities/category/ui';
import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { ValidationRulesStore } from '@marketplace/catalog-ops/validation-rules/data-access';
import { BUSINESS_RULE_VIEWS } from '@marketplace/entities/business-rule/ui';

/** Checks that stop bad product data. */
export const routes = pagesOf(
  {
    domain: 'catalog-ops/validation-rules',
    access: 'permission',
    store: ValidationRulesStore,
    views: BUSINESS_RULE_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'validation-rules',
      title: 'Validation rules',
      intro: 'Rules by category.',
      views: CATEGORY_VIEWS,
      all: 'categories',
    },
    {
      page: 'detail',
      name: 'validation-rule',
      title: 'Validation rule',
    },
    {
      page: 'ask',
      name: 'write-a-validation-rule',
      title: 'Write a validation rule',
      intro: 'Say what a valid product looks like.',
      submit: 'Save the rule',
      done: 'The rule runs on new data.',
      steps: [
        {
          name: 'Rule',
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
                name: 'category',
                label: 'Category',
                type: 'text',
                required: true,
              },
              { name: 'field', label: 'Field', type: 'text', required: true },
              {
                name: 'condition',
                label: 'Condition',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Required',
                  'Within a range',
                  'Matches a list',
                ]),
              },
              {
                name: 'severity',
                label: 'Severity',
                type: 'choice',
                options: toOptions(['Block', 'Warn']),
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'rule-hit-rate',
      title: 'Rule hit rate',
      intro: 'Which rules stop the most rows.',
      notes: [
        {
          heading: 'Noisy rules',
          text: 'A rule that fails everything teaches people to ignore it.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'try-a-rule-on-samples',
      title: 'Try a rule on samples',
      intro: 'Check a rule against sample rows first.',
      submit: 'Run it',
      done: 'Here is what would fail.',
      steps: [
        {
          name: 'Trial',
          schema: {
            fields: [
              {
                name: 'ruleName',
                label: 'Rule name',
                type: 'text',
                required: true,
              },
              {
                name: 'sampleRowsOne',
                label: 'Sample rows, one per line',
                type: 'long-text',
                required: true,
              },
            ],
          },
        },
      ],
    },
  ],
);
