import { toOptions } from '@marketplace/core/forms/util';
import { METRIC_VIEWS } from '@marketplace/entities/metric/ui';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { SynonymsStore } from '@marketplace/merchandising/synonyms/data-access';
import { BUSINESS_RULE_VIEWS } from '@marketplace/entities/business-rule/ui';

/** Words that mean the same, so no search comes back empty. */
export const routes = pagesOf(
  {
    domain: 'merchandising/synonyms',
    access: 'permission',
    store: SynonymsStore,
    views: BUSINESS_RULE_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'synonym-groups',
      title: 'Synonym groups',
      intro: 'Words we treat as one when somebody searches.',
    },
    {
      page: 'detail',
      name: 'synonym-group',
      title: 'Synonym group',
    },
    {
      page: 'ask',
      name: 'add-synonyms',
      title: 'Add synonyms',
      intro: 'Tell the search that a sofa and a couch are one thing.',
      submit: 'Add them',
      done: 'Searches use these words from now on.',
      steps: [
        {
          name: 'Words',
          schema: {
            fields: [
              {
                name: 'firstWord',
                label: 'First word',
                type: 'text',
                required: true,
              },
              {
                name: 'alsoWrittenAs',
                label: 'Also written as',
                type: 'long-text',
                required: true,
              },
              {
                name: 'worksBothWays',
                label: 'Works both ways',
                type: 'yes-no',
              },
            ],
          },
        },
        {
          name: 'Where',
          schema: {
            fields: [
              {
                name: 'language',
                label: 'Language',
                type: 'choice',
                required: true,
                options: toOptions(['English', 'German', 'French', 'Spanish']),
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'zero-result-searches',
      title: 'Zero result searches',
      intro: 'What people typed and got nothing for.',
      views: METRIC_VIEWS,
      all: 'metrics',
    },
    {
      page: 'ask',
      name: 'redirect-a-search-term',
      title: 'Redirect a search term',
      intro: 'Send a word straight to a page instead of a list.',
      submit: 'Redirect it',
      done: 'Shoppers now land where you sent them.',
      steps: [
        {
          name: 'Redirect',
          schema: {
            fields: [
              {
                name: 'searchTerm',
                label: 'Search term',
                type: 'text',
                required: true,
              },
              {
                name: 'whereSend',
                label: 'Where to send it',
                type: 'link',
                required: true,
              },
            ],
          },
        },
        {
          name: 'Time',
          schema: {
            fields: [
              { name: 'from', label: 'From', type: 'date' },
              { name: 'until', label: 'Until', type: 'date' },
            ],
          },
        },
      ],
    },
  ],
);
