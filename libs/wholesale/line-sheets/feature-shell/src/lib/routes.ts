import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { LineSheetsStore } from '@marketplace/wholesale/line-sheets/data-access';
import { CATALOG_VIEWS } from '@marketplace/entities/catalog/ui';

/** Price lists with pictures that dealers order from. */
export const routes = pagesOf(
  {
    domain: 'wholesale/line-sheets',
    access: 'permission',
    store: LineSheetsStore,
    views: CATALOG_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'line-sheets',
      title: 'Line sheets',
      intro: 'Every sheet, the season it covers and who may see it.',
    },
    {
      page: 'detail',
      name: 'line-sheet',
      title: 'Line sheet',
    },
    {
      page: 'ask',
      name: 'compose-a-line-sheet',
      title: 'Compose a line sheet',
      intro: 'Pick a range and decide what dealers see.',
      submit: 'Compose it',
      done: 'The sheet is drafted. Check prices before you release it.',
      steps: [
        {
          name: 'Range',
          schema: {
            fields: [
              {
                name: 'sheetName',
                label: 'Sheet name',
                type: 'text',
                required: true,
              },
              {
                name: 'articleNumbersGroups',
                label: 'Article numbers or groups',
                type: 'long-text',
                required: true,
              },
            ],
          },
        },
        {
          name: 'Terms',
          schema: {
            fields: [
              {
                name: 'priceLevel',
                label: 'Price level',
                type: 'choice',
                required: true,
                options: toOptions(['Registered', 'Silver', 'Gold']),
              },
              { name: 'orderBy', label: 'Order by', type: 'date' },
              {
                name: 'showRecommendedRetail',
                label: 'Show recommended retail prices',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'line-sheet-reach',
      title: 'Line sheet reach',
      intro: 'Which dealers opened a sheet and which ordered from it.',
    },
    {
      page: 'ask',
      name: 'schedule-a-release',
      title: 'Schedule a release',
      intro: 'A sheet goes out to all chosen dealers at the same moment.',
      submit: 'Schedule it',
      done: 'The release is scheduled. Dealers hear of it that morning.',
      steps: [
        {
          name: 'Release',
          schema: {
            fields: [
              {
                name: 'sheetName',
                label: 'Sheet name',
                type: 'text',
                required: true,
              },
              {
                name: 'release',
                label: 'Release on',
                type: 'date',
                required: true,
              },
              { name: 'at', label: 'At', type: 'time' },
            ],
          },
        },
        {
          name: 'Audience',
          schema: {
            fields: [
              {
                name: 'dealerLevels',
                label: 'Dealer levels',
                type: 'choices',
                required: true,
                options: toOptions([
                  'Registered',
                  'Silver',
                  'Gold',
                  'Flagship',
                ]),
              },
              {
                name: 'noteDealers',
                label: 'Note to dealers',
                type: 'long-text',
              },
            ],
          },
        },
      ],
    },
  ],
);
