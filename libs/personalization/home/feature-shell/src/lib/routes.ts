import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { HomeStore } from '@marketplace/personalization/home/data-access';
import { SEGMENT_VIEWS } from '@marketplace/entities/segment/ui';

/** Places where content differs by visitor. */
export const routes = pagesOf(
  {
    domain: 'personalization/home',
    access: 'permission',
    store: HomeStore,
    views: SEGMENT_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'personalized-placements',
      title: 'Personalized placements',
      intro: 'Audiences with a placement of their own.',
    },
    {
      page: 'detail',
      name: 'placement',
      title: 'Placement',
    },
    {
      page: 'ask',
      name: 'create-a-placement',
      title: 'Create a placement',
      intro: 'Pick a spot and who gets something special there.',
      submit: 'Create it',
      done: 'The placement is set up, paused until you start it.',
      steps: [
        {
          name: 'Spot',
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
                name: 'page',
                label: 'Page',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Landing',
                  'Category',
                  'Listing',
                  'Basket',
                ]),
              },
            ],
          },
        },
        {
          name: 'Content',
          schema: {
            fields: [
              {
                name: 'audience',
                label: 'Audience',
                type: 'text',
                required: true,
              },
              {
                name: 'theySeeInstead',
                label: 'What they see instead',
                type: 'long-text',
                required: true,
              },
              {
                name: 'keepComparisonGroup',
                label: 'Keep a comparison group',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'personalization-lift',
      title: 'Personalization lift',
      intro: 'What tailoring adds compared with showing everyone the same.',
    },
    {
      page: 'ask',
      name: 'pause-placements',
      title: 'Pause placements',
      intro: 'For sales days, faults or second thoughts.',
      submit: 'Pause them',
      done: 'Everybody sees the standard page again.',
      steps: [
        {
          name: 'Pause',
          schema: {
            fields: [
              {
                name: 'which',
                label: 'Which',
                type: 'choice',
                required: true,
                options: toOptions(['All', 'One page', 'One audience']),
              },
              {
                name: 'pageAudienceName',
                label: 'Page or audience name',
                type: 'text',
              },
            ],
          },
        },
        {
          name: 'Until',
          schema: {
            fields: [
              { name: 'resume', label: 'Resume on', type: 'date' },
              {
                name: 'reason',
                label: 'Reason',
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
