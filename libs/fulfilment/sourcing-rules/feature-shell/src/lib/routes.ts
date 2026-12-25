import { STORE_VIEWS } from '@marketplace/entities/store/ui';
import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { SourcingRulesStore } from '@marketplace/fulfilment/sourcing-rules/data-access';
import { BUSINESS_RULE_VIEWS } from '@marketplace/entities/business-rule/ui';

/** Which place ships which order. */
export const routes = pagesOf(
  {
    domain: 'fulfilment/sourcing-rules',
    access: 'permission',
    store: SourcingRulesStore,
    views: BUSINESS_RULE_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'sourcing-rules',
      title: 'Sourcing rules',
      intro: 'Priorities for choosing a location.',
      views: STORE_VIEWS,
      all: 'stores',
    },
    {
      page: 'detail',
      name: 'sourcing-rule',
      title: 'Sourcing rule',
    },
    {
      page: 'ask',
      name: 'write-a-sourcing-rule',
      title: 'Write a sourcing rule',
      intro: 'Decide what matters when two places could ship.',
      submit: 'Save the rule',
      done: 'It is a draft until tested.',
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
                name: 'prefer',
                label: 'Prefer',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Nearest place',
                  'Cheapest parcel',
                  'Oldest stock',
                  'Fewest parcels',
                ]),
              },
            ],
          },
        },
        {
          name: 'Scope',
          schema: {
            fields: [
              { name: 'country', label: 'Country', type: 'text' },
              {
                name: 'aboveOrderValue',
                label: 'Above order value',
                type: 'number',
                min: 0,
                max: 100000,
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'rule-outcomes',
      title: 'Rule outcomes',
      intro: 'How far parcels travelled and what that cost, per rule.',
      views: STORE_VIEWS,
      all: 'stores',
    },
    {
      page: 'ask',
      name: 'simulate-sourcing',
      title: 'Simulate sourcing',
      intro: 'Try a rule on last month’s orders.',
      submit: 'Simulate',
      done: 'This is where each order would have gone.',
      steps: [
        {
          name: 'Test',
          schema: {
            fields: [
              {
                name: 'sourcingRule',
                label: 'Sourcing rule',
                type: 'text',
                required: true,
              },
              { name: 'from', label: 'From', type: 'date', required: true },
              { name: 'until', label: 'Until', type: 'date', required: true },
            ],
          },
        },
      ],
    },
  ],
);
