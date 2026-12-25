import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { RecommendationsStore } from '@marketplace/marketing/recommendations/data-access';

/** Which listings are suggested to whom. */
export const routes = pagesOf(
  {
    domain: 'marketing/recommendations',
    access: 'permission',
    store: RecommendationsStore,
  },
  [
    {
      page: 'own-list',
      name: 'recommendation-rules',
      title: 'Recommendation rules',
      intro: 'What is suggested where. The first rule that fits wins.',
      columns: [
        { name: 'rule', label: 'Rule', type: 'text' },
        { name: 'shown', label: 'Shown to', type: 'text' },
        { name: 'shows', label: 'Shows', type: 'text' },
        { name: 'clicks', label: 'Clicks', type: 'number' },
        { name: 'active', label: 'Active', type: 'yes' },
      ],
    },
    {
      page: 'settings',
      name: 'recommendation-editor',
      title: 'Recommendation editor',
      intro: 'How suggestions are chosen.',
      submit: 'Save the rules',
      done: 'Saved.',
      steps: [
        {
          name: 'Choice',
          schema: {
            fields: [
              {
                name: 'based',
                label: 'Based on',
                type: 'choice',
                required: true,
                options: toOptions([
                  'What was viewed',
                  'What was bought',
                  'What is new',
                ]),
              },
              {
                name: 'listingsPerRow',
                label: 'Listings per row',
                type: 'number',
                min: 2,
                max: 12,
              },
              {
                name: 'neverShowSomebody',
                label: 'Never show what somebody already bought',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
  ],
);
