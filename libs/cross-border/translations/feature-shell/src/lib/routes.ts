import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { TranslationsStore } from '@marketplace/cross-border/translations/data-access';
import { LISTING_VIEWS } from '@marketplace/entities/listing/ui';

/** Listings in the buyer’s language. */
export const routes = pagesOf(
  {
    domain: 'cross-border/translations',
    access: 'permission',
    store: TranslationsStore,
    views: LISTING_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'listing-translations',
      title: 'Listing translations',
      intro: 'Listings offered in more than one language.',
    },
    {
      page: 'detail',
      name: 'listing-translation',
      title: 'Listing translation',
    },
    {
      page: 'ask',
      name: 'order-a-translation',
      title: 'Order a translation',
      intro: 'Sell to people who don’t read your language.',
      submit: 'Order it',
      done: 'A translator has the job.',
      about: 'listing',
      steps: [
        {
          name: 'Listing',
          schema: {
            fields: [
              {
                name: 'listingNumber',
                label: 'Listing number',
                type: 'text',
                required: true,
              },
              {
                name: 'into',
                label: 'Into',
                type: 'choice',
                required: true,
                options: toOptions([
                  'German',
                  'French',
                  'Spanish',
                  'Italian',
                  'Polish',
                ]),
              },
            ],
          },
        },
        {
          name: 'Service',
          schema: {
            fields: [
              {
                name: 'quality',
                label: 'Quality',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Machine only',
                  'Machine then person',
                  'Person only',
                ]),
              },
              { name: 'neededBy', label: 'Needed by', type: 'date' },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'language-coverage',
      title: 'Language coverage',
      intro: 'Which listings are readable in which language.',
    },
    {
      page: 'ask',
      name: 'edit-a-glossary-term',
      title: 'Edit a glossary term',
      intro: 'Say once how a word is rendered.',
      submit: 'Save the term',
      done: 'Translators will use it from now.',
      about: 'listing',
      steps: [
        {
          name: 'Term',
          schema: {
            fields: [
              {
                name: 'originalWord',
                label: 'Original word',
                type: 'text',
                required: true,
              },
              {
                name: 'translation',
                label: 'Translation',
                type: 'text',
                required: true,
              },
              {
                name: 'language',
                label: 'Language',
                type: 'choice',
                required: true,
                options: toOptions([
                  'German',
                  'French',
                  'Spanish',
                  'Italian',
                  'Polish',
                ]),
              },
              { name: 'note', label: 'Note', type: 'long-text' },
            ],
          },
        },
      ],
    },
  ],
);
