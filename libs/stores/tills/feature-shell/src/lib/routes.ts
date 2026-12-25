import { pagesOf } from '@marketplace/core/kinds/feature';
import { TillsStore } from '@marketplace/stores/tills/data-access';
import { TILL_VIEWS } from '@marketplace/entities/till/ui';

/** The cash drawers. */
export const routes = pagesOf(
  {
    domain: 'stores/tills',
    access: 'permission',
    store: TillsStore,
    views: TILL_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'tills',
      title: 'Tills',
      intro: 'Which tills are open, and what should be in each.',
    },
    {
      page: 'detail',
      name: 'till',
      title: 'Till',
    },
    {
      page: 'ask',
      name: 'close-the-till',
      title: 'Close the till',
      intro: 'Count twice. Then count once more if it does not add up.',
      submit: 'Close it',
      done: 'Closed. Any difference is noted.',
      steps: [
        {
          name: 'Count',
          schema: {
            fields: [
              {
                name: 'cashCounted',
                label: 'Cash counted',
                type: 'number',
                required: true,
                min: 0,
                max: 1000000,
              },
              {
                name: 'cardSlips',
                label: 'Card slips',
                type: 'number',
                min: 0,
                max: 10000,
              },
            ],
          },
        },
        {
          name: 'Difference',
          schema: {
            fields: [
              {
                name: 'whyDiffer',
                label: 'Why does it differ?',
                type: 'long-text',
              },
              {
                name: 'moneyTakenSafe',
                label: 'Money taken to the safe',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
  ],
);
