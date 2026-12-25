import { LISTING_VIEWS } from '@marketplace/entities/listing/ui';
import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { PurchaseListsStore } from '@marketplace/procurement/purchase-lists/data-access';
import { ITEM_VIEWS } from '@marketplace/entities/item/ui';

/** Lists of things bought again and again. */
export const routes = pagesOf(
  {
    domain: 'procurement/purchase-lists',
    access: 'signed-in',
    store: PurchaseListsStore,
    views: ITEM_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'shared-purchase-lists',
      title: 'Shared purchase lists',
      intro: 'Lists your colleagues keep for the usual orders.',
    },
    {
      page: 'detail',
      name: 'purchase-list',
      title: 'Purchase list',
      views: LISTING_VIEWS,
      one: 'listing',
      all: 'listings',
    },
    {
      page: 'ask',
      name: 'build-a-purchase-list',
      title: 'Build a purchase list',
      intro: 'Collect the things your team orders most.',
      submit: 'Save the list',
      done: 'The list is saved and ready to use.',
      about: 'listing',
      steps: [
        {
          name: 'List',
          schema: {
            fields: [
              {
                name: 'nameList',
                label: 'Name of the list',
                type: 'text',
                required: true,
              },
              { name: 'whichTeam', label: 'For which team?', type: 'text' },
            ],
          },
        },
        {
          name: 'Entries',
          schema: {
            fields: [
              {
                name: 'articleNumbersOne',
                label: 'Article numbers, one per line',
                type: 'long-text',
                required: true,
              },
              {
                name: 'remindUsEvery',
                label: 'Remind us every',
                type: 'choice',
                options: toOptions(['Never', 'Week', 'Month']),
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'list-usage',
      title: 'List usage',
      intro: 'Which lists people use, and which gather dust.',
      notes: [
        {
          heading: 'Tidy up',
          text: 'A list unused for half a year is worth a second look.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'share-a-purchase-list',
      title: 'Share a purchase list',
      intro: 'Let others order from your list without copying it.',
      submit: 'Share it',
      done: 'Shared. They find it among their lists.',
      about: 'listing',
      steps: [
        {
          name: 'Who',
          schema: {
            fields: [
              {
                name: 'colleagueTeam',
                label: 'Colleague or team',
                type: 'text',
                required: true,
              },
              {
                name: 'mayTheyChange',
                label: 'May they change it?',
                type: 'yes-no',
              },
              { name: 'note', label: 'A note', type: 'long-text' },
            ],
          },
        },
      ],
    },
  ],
);
