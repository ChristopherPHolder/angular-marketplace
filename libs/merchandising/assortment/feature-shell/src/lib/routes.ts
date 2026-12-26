import { toOptions } from '@marketplace/core/forms/util';
import { ITEM_VIEWS } from '@marketplace/entities/item/ui';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { AssortmentStore } from '@marketplace/merchandising/assortment/data-access';
import { PLAN_VIEWS } from '@marketplace/entities/plan/ui';

/** Which goods are carried, and how much choice there is. */
export const routes = pagesOf(
  {
    domain: 'merchandising/assortment',
    access: 'permission',
    store: AssortmentStore,
    views: PLAN_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'assortment-plans',
      title: 'Assortment plans',
      intro: 'What is meant to be on offer, by range and season.',
    },
    {
      page: 'detail',
      name: 'assortment-plan',
      title: 'Assortment plan',
    },
    {
      page: 'ask',
      name: 'build-an-assortment',
      title: 'Build an assortment',
      intro: 'Set out the ranges you want to carry next season.',
      submit: 'Save the draft',
      done: 'Your draft is saved for review.',
      steps: [
        {
          name: 'Plan',
          schema: {
            fields: [
              {
                name: 'namePlan',
                label: 'Name of the plan',
                type: 'text',
                required: true,
              },
              {
                name: 'season',
                label: 'Season',
                type: 'choice',
                required: true,
                options: toOptions(['Spring', 'Summer', 'Autumn', 'Winter']),
              },
            ],
          },
        },
        {
          name: 'Ranges',
          schema: {
            fields: [
              {
                name: 'whichRanges',
                label: 'Which ranges',
                type: 'long-text',
                required: true,
              },
              {
                name: 'manyItems',
                label: 'How many items',
                type: 'number',
                min: 1,
                max: 10000,
              },
              {
                name: 'targetMarginPercent',
                label: 'Target margin in percent',
                type: 'number',
                min: 1,
                max: 90,
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'assortment-breadth',
      title: 'Assortment breadth',
      intro: 'Where the choice is wide, and where shoppers find too little.',
      views: ITEM_VIEWS,
      all: 'items',
    },
    {
      page: 'ask',
      name: 'drop-a-range',
      title: 'Drop a range',
      intro: 'Stop buying a range, and decide what happens to the rest.',
      submit: 'Drop the range',
      done: 'The range is marked to run out.',
      steps: [
        {
          name: 'Range',
          schema: {
            fields: [
              {
                name: 'rangeDrop',
                label: 'Range to drop',
                type: 'text',
                required: true,
              },
              { name: 'lastOrderDay', label: 'Last order day', type: 'date' },
            ],
          },
        },
        {
          name: 'Leftovers',
          schema: {
            fields: [
              {
                name: 'happensStock',
                label: 'What happens to the stock',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Sell through',
                  'Mark down',
                  'Return to supplier',
                ]),
              },
              { name: 'why', label: 'Why', type: 'long-text' },
            ],
          },
        },
      ],
    },
  ],
);
