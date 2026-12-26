import { MARKET_VIEWS } from '@marketplace/entities/market/ui';
import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { LocalRulesStore } from '@marketplace/cross-border/local-rules/data-access';
import { POLICY_VIEWS } from '@marketplace/entities/policy/ui';

/** Laws on selling that differ from place to place. */
export const routes = pagesOf(
  {
    domain: 'cross-border/local-rules',
    access: 'permission',
    store: LocalRulesStore,
    views: POLICY_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'local-selling-rules',
      title: 'Local selling rules',
      intro: 'What each country asks of a seller.',
      views: MARKET_VIEWS,
      all: 'markets',
    },
    {
      page: 'detail',
      name: 'local-selling-rule',
      title: 'Local selling rule',
    },
    {
      page: 'ask',
      name: 'record-a-local-rule',
      title: 'Record a local rule',
      intro: 'Write down what you learnt, so it stays learnt.',
      submit: 'Record it',
      done: 'The rule is noted for review.',
      steps: [
        {
          name: 'Rule',
          schema: {
            fields: [
              {
                name: 'country',
                label: 'Country',
                type: 'text',
                required: true,
              },
              {
                name: 'topic',
                label: 'Topic',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Consumer rights',
                  'Labelling',
                  'Packaging',
                  'Data',
                  'Opening hours',
                ]),
              },
            ],
          },
        },
        {
          name: 'Detail',
          schema: {
            fields: [
              {
                name: 'requires',
                label: 'What it requires',
                type: 'long-text',
                required: true,
              },
              { name: 'source', label: 'Source', type: 'link' },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'compliance-by-country',
      title: 'Compliance by country',
      intro: 'Where we follow the rules, and where work is left.',
      views: MARKET_VIEWS,
      all: 'markets',
    },
    {
      page: 'ask',
      name: 'assess-a-new-market',
      title: 'Assess a new market',
      intro: 'Find the surprises before the first order.',
      submit: 'Start the assessment',
      done: 'The checklist is being worked through.',
      steps: [
        {
          name: 'Market',
          schema: {
            fields: [
              {
                name: 'country',
                label: 'Country',
                type: 'text',
                required: true,
              },
              {
                name: 'categoriesSell',
                label: 'Categories to sell',
                type: 'long-text',
                required: true,
              },
              { name: 'decideBy', label: 'Decide by', type: 'date' },
            ],
          },
        },
      ],
    },
  ],
);
