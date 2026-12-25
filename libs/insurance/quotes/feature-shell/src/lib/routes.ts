import { toOptions } from '@marketplace/core/forms/util';
import { COVER_VIEWS } from '@marketplace/entities/cover/ui';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { QuotesStore } from '@marketplace/insurance/quotes/data-access';
import { QUOTE_VIEWS } from '@marketplace/entities/quote/ui';

/** Prices offered for a cover. */
export const routes = pagesOf(
  {
    domain: 'insurance/quotes',
    access: 'permission',
    store: QuotesStore,
    views: QUOTE_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'cover-quotes',
      title: 'Cover quotes',
      intro: 'Offers made and their answers.',
      always: { kind: 'insurance' },
    },
    {
      page: 'detail',
      name: 'cover-quote',
      title: 'Cover quote',
    },
    {
      page: 'ask',
      name: 'quote-a-cover',
      title: 'Quote a cover',
      intro: 'A price before a promise.',
      submit: 'Ask for the price',
      done: 'Here is your price. It holds for two weeks.',
      steps: [
        {
          name: 'Object',
          schema: {
            fields: [
              {
                name: 'beCovered',
                label: 'What is to be covered',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Vehicle',
                  'Home goods',
                  'Electronics',
                  'Valuables',
                ]),
              },
              {
                name: 'itsValue',
                label: 'Its value',
                type: 'number',
                required: true,
                min: 50,
                max: 1000000,
              },
            ],
          },
        },
        {
          name: 'Holder',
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
                name: 'eMail',
                label: 'E-mail',
                type: 'text',
                required: true,
                autocomplete: 'email',
              },
              {
                name: 'claimsLastFive',
                label: 'Claims in the last five years',
                type: 'number',
                min: 0,
                max: 20,
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'quote-conversion',
      title: 'Quote conversion',
      intro: 'How many offers become policies.',
      views: COVER_VIEWS,
      all: 'covers',
    },
    {
      page: 'ask',
      name: 'adjust-a-premium',
      title: 'Adjust a premium',
      intro: 'When new facts change the risk.',
      submit: 'Change the price',
      done: 'The new offer is sent.',
      steps: [
        {
          name: 'Change',
          schema: {
            fields: [
              {
                name: 'quoteNumber',
                label: 'Quote number',
                type: 'text',
                required: true,
              },
              {
                name: 'newPremium',
                label: 'New premium',
                type: 'number',
                required: true,
                min: 0,
                max: 10000,
              },
              {
                name: 'why',
                label: 'Why',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Wrong details',
                  'Added protection',
                  'Discount',
                  'Higher risk',
                ]),
              },
            ],
          },
        },
      ],
    },
  ],
);
