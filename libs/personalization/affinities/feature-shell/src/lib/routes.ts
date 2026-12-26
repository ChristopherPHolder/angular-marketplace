import { pagesOf } from '@marketplace/core/kinds/feature';
import { AffinitiesStore } from '@marketplace/personalization/affinities/data-access';
import { CATEGORY_VIEWS } from '@marketplace/entities/category/ui';

/** What people like, by category. */
export const routes = pagesOf(
  {
    domain: 'personalization/affinities',
    access: 'permission',
    store: AffinitiesStore,
    views: CATEGORY_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'affinity-profiles',
      title: 'Affinity profiles',
      intro: 'Categories and the interest in them.',
    },
    {
      page: 'detail',
      name: 'affinity-profile',
      title: 'Affinity profile',
    },
    {
      page: 'ask',
      name: 'tune-an-affinity',
      title: 'Tune an affinity',
      intro: 'Correct what the data gets wrong.',
      submit: 'Tune it',
      done: 'The new strength applies from tonight.',
      steps: [
        {
          name: 'Affinity',
          schema: {
            fields: [
              {
                name: 'category',
                label: 'Category',
                type: 'text',
                required: true,
              },
              {
                name: 'relatedCategory',
                label: 'Related category',
                type: 'text',
                required: true,
              },
              {
                name: 'strength',
                label: 'Strength',
                type: 'number',
                required: true,
                min: 0,
                max: 100,
              },
              { name: 'why', label: 'Why', type: 'long-text' },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'affinity-map',
      title: 'Affinity map',
      intro: 'Which interests go together.',
    },
    {
      page: 'ask',
      name: 'merge-affinities',
      title: 'Merge affinities',
      intro: 'Two names for one taste split the signal.',
      submit: 'Merge them',
      done: 'The interests are counted as one.',
      steps: [
        {
          name: 'Merge',
          schema: {
            fields: [
              { name: 'keep', label: 'Keep', type: 'text', required: true },
              {
                name: 'foldInto',
                label: 'Fold into it',
                type: 'text',
                required: true,
              },
              {
                name: 'noteTeam',
                label: 'Note for the team',
                type: 'long-text',
              },
            ],
          },
        },
      ],
    },
  ],
);
