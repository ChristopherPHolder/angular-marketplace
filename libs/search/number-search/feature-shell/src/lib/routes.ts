import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { NumberSearchStore } from '@marketplace/search/number-search/data-access';

/** Finding one thing by its number. */
export const routes = pagesOf(
  { domain: 'search/number-search', store: NumberSearchStore, isOnShow: true },
  [
    {
      page: 'ask',
      name: 'look-up-by-number',
      title: 'Look up by number',
      intro:
        'For a part number, a licence plate, an ISBN or an article number.',
      submit: 'Look it up',
      done: 'We found it.',
      about: 'listing',
      steps: [
        {
          name: 'Number',
          schema: {
            fields: [
              {
                name: 'kindNumber',
                label: 'Kind of number',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Article number',
                  'Part number',
                  'Licence plate',
                  'ISBN',
                ]),
              },
              {
                name: 'number',
                label: 'The number',
                type: 'text',
                required: true,
              },
            ],
          },
        },
      ],
    },
  ],
);
