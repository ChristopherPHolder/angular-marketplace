import { LISTING_VIEWS } from '@marketplace/entities/listing/ui';
import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { CategoryCurationStore } from '@marketplace/merchandising/category-curation/data-access';
import { CATEGORY_VIEWS } from '@marketplace/entities/category/ui';

/** What shoppers find first inside a category. */
export const routes = pagesOf(
  {
    domain: 'merchandising/category-curation',
    access: 'permission',
    store: CategoryCurationStore,
    views: CATEGORY_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'curated-categories',
      title: 'Curated categories',
      intro: 'Categories where somebody chose the order by hand.',
    },
    {
      page: 'detail',
      name: 'curated-category',
      title: 'Curated category',
      related: { views: LISTING_VIEWS, all: 'listings' },
    },
    {
      page: 'ask',
      name: 'pin-listings',
      title: 'Pin listings',
      intro: 'Hold chosen listings at the top, whatever the ranking would do.',
      submit: 'Pin them',
      done: 'They stay at the top until the date you gave.',
      about: 'listing',
      steps: [
        {
          name: 'Where',
          schema: {
            fields: [
              {
                name: 'categoryName',
                label: 'Category name',
                type: 'text',
                required: true,
              },
              {
                name: 'listingNumbers',
                label: 'Listing numbers',
                type: 'long-text',
                required: true,
              },
            ],
          },
        },
        {
          name: 'How long',
          schema: {
            fields: [
              { name: 'from', label: 'From', type: 'date' },
              { name: 'until', label: 'Until', type: 'date' },
              {
                name: 'showPickedMark',
                label: 'Show a “picked for you” mark',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'category-performance',
      title: 'Category performance',
      intro: 'Views, sales and dead ends, category by category.',
    },
    {
      page: 'ask',
      name: 'bury-listings',
      title: 'Bury listings',
      intro: 'Push weak offers to the end without taking them off the market.',
      submit: 'Move them down',
      done: 'They now appear after everything else.',
      about: 'listing',
      steps: [
        {
          name: 'Which',
          schema: {
            fields: [
              {
                name: 'categoryName',
                label: 'Category name',
                type: 'text',
                required: true,
              },
              {
                name: 'listingNumbers',
                label: 'Listing numbers',
                type: 'long-text',
                required: true,
              },
            ],
          },
        },
        {
          name: 'Why',
          schema: {
            fields: [
              {
                name: 'reason',
                label: 'Reason',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Poor pictures',
                  'Slow delivery',
                  'Many returns',
                  'Out of season',
                ]),
              },
              {
                name: 'noteSeller',
                label: 'Note for the seller',
                type: 'long-text',
              },
            ],
          },
        },
      ],
    },
  ],
);
