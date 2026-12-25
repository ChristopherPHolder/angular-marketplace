import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { GuidedSearchStore } from '@marketplace/search/guided-search/data-access';

/** A few questions instead of a search field. */
export const routes = pagesOf(
  { domain: 'search/guided-search', store: GuidedSearchStore, isOnShow: true },
  [
    {
      page: 'ask',
      name: 'help-me-choose',
      title: 'Help me choose',
      intro: 'Five questions, and you have a shortlist.',
      submit: 'Show what fits',
      done: 'These fit best.',
      about: 'listing',
      steps: [
        {
          name: 'What for',
          schema: {
            fields: [
              {
                name: 'who',
                label: 'Who is it for?',
                type: 'choice',
                required: true,
                options: toOptions(['Me', 'A present', 'My company']),
              },
              {
                name: 'oftenWillUse',
                label: 'How often will you use it?',
                type: 'choice',
                options: toOptions(['Every day', 'Every week', 'Now and then']),
              },
            ],
          },
        },
        {
          name: 'What matters',
          schema: {
            fields: [
              {
                name: 'mattersMost',
                label: 'What matters most?',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Price',
                  'Quality',
                  'Close by',
                  'Quick to get',
                ]),
              },
              {
                name: 'newUsed',
                label: 'New or used?',
                type: 'choice',
                options: toOptions(['New', 'Used', 'Both']),
              },
            ],
          },
        },
        {
          name: 'Money',
          schema: {
            fields: [
              {
                name: 'wantSpendMost',
                label: 'What do you want to spend at most?',
                type: 'number',
                min: 1,
                max: 1000000,
              },
            ],
          },
        },
      ],
    },
  ],
);
