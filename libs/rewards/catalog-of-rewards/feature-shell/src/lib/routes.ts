import { toOptions } from '@marketplace/core/forms/util';
import { ITEM_VIEWS } from '@marketplace/entities/item/ui';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { CatalogOfRewardsStore } from '@marketplace/rewards/catalog-of-rewards/data-access';
import { REWARD_VIEWS } from '@marketplace/entities/reward/ui';

/** What points can buy. */
export const routes = pagesOf(
  {
    domain: 'rewards/catalog-of-rewards',
    access: 'permission',
    store: CatalogOfRewardsStore,
    views: REWARD_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'rewards',
      title: 'Rewards',
      intro: 'Everything members can exchange points for.',
    },
    {
      page: 'detail',
      name: 'reward-detail',
      title: 'Reward detail',
    },
    {
      page: 'ask',
      name: 'add-a-reward',
      title: 'Add a reward',
      intro: 'Put something new within reach of members.',
      submit: 'Add it',
      done: 'The reward waits for approval.',
      steps: [
        {
          name: 'Reward',
          schema: {
            fields: [
              { name: 'title', label: 'Title', type: 'text', required: true },
              {
                name: 'kind',
                label: 'Kind',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Voucher',
                  'Goods',
                  'Experience',
                  'Donation',
                ]),
              },
            ],
          },
        },
        {
          name: 'Cost',
          schema: {
            fields: [
              {
                name: 'pointsNeeded',
                label: 'Points needed',
                type: 'number',
                required: true,
                min: 1,
                max: 1000000,
              },
              {
                name: 'manyAvailable',
                label: 'How many available',
                type: 'number',
                min: 0,
                max: 100000,
              },
              { name: 'description', label: 'Description', type: 'long-text' },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'reward-popularity',
      title: 'Reward popularity',
      intro: 'What members want, and what nobody touches.',
      views: ITEM_VIEWS,
      all: 'items',
    },
    {
      page: 'ask',
      name: 'restock-a-reward',
      title: 'Restock a reward',
      intro: 'Fill up a reward that ran out.',
      submit: 'Add stock',
      done: 'More are available now.',
      steps: [
        {
          name: 'Stock',
          schema: {
            fields: [
              {
                name: 'rewardTitle',
                label: 'Reward title',
                type: 'text',
                required: true,
              },
              {
                name: 'manyMore',
                label: 'How many more',
                type: 'number',
                required: true,
                min: 1,
                max: 10000,
              },
              { name: 'expected', label: 'Expected on', type: 'date' },
            ],
          },
        },
      ],
    },
  ],
);
