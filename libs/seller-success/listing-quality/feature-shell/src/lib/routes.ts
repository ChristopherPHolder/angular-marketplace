import { METRIC_VIEWS } from '@marketplace/entities/metric/ui';
import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { ListingQualityStore } from '@marketplace/seller-success/listing-quality/data-access';
import { LISTING_VIEWS } from '@marketplace/entities/listing/ui';

/** Making listings easier to find and buy. */
export const routes = pagesOf(
  {
    domain: 'seller-success/listing-quality',
    access: 'signed-in',
    store: ListingQualityStore,
    views: LISTING_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'listings-to-improve',
      title: 'Listings to improve',
      intro: 'Listings that could do better, worst first.',
    },
    {
      page: 'detail',
      name: 'listing-diagnosis',
      title: 'Listing diagnosis',
    },
    {
      page: 'change',
      name: 'fix-a-listing',
      title: 'Fix a listing',
      intro: 'Improve title, pictures and details.',
      submit: 'Save the changes',
      done: 'Saved. The score updates soon.',
    },
    {
      page: 'overview',
      name: 'quality-score',
      title: 'Quality score',
      intro: 'How good your listings are, over time.',
      views: METRIC_VIEWS,
      all: 'metrics',
      notes: [
        {
          heading: 'Pictures first',
          text: 'More and clearer pictures lift the score most.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'rewrite-titles-in-bulk',
      title: 'Rewrite titles in bulk',
      intro: 'Apply one pattern to many titles.',
      submit: 'Preview titles',
      done: 'Your preview is being prepared.',
      about: 'listing',
      steps: [
        {
          name: 'Pattern',
          schema: {
            fields: [
              {
                name: 'whichListings',
                label: 'Which listings?',
                type: 'choice',
                required: true,
                options: toOptions(['All live', 'Low scoring', 'One category']),
              },
              {
                name: 'titlePattern',
                label: 'Title pattern',
                type: 'text',
                required: true,
              },
              {
                name: 'keepBrandName',
                label: 'Keep the brand name',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
  ],
);
