import { LISTING_VIEWS } from '@marketplace/entities/listing/ui';
import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { MatchingStore } from '@marketplace/catalog-ops/matching/data-access';
import { ITEM_VIEWS } from '@marketplace/entities/item/ui';

/** Deciding whether two offers are the same product. */
export const routes = pagesOf(
  {
    domain: 'catalog-ops/matching',
    access: 'permission',
    store: MatchingStore,
    views: ITEM_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'match-candidates',
      title: 'Match candidates',
      intro: 'Offers that may match an existing product.',
      views: LISTING_VIEWS,
      all: 'listings',
    },
    {
      page: 'detail',
      name: 'match-candidate',
      title: 'Match candidate',
      related: { views: LISTING_VIEWS, all: 'listings' },
    },
    {
      page: 'ask',
      name: 'confirm-a-match',
      title: 'Confirm a match',
      intro: 'Say whether it is the same product.',
      submit: 'Save the decision',
      done: 'Saved. The offer is linked.',
      about: 'listing',
      steps: [
        {
          name: 'Match',
          schema: {
            fields: [
              {
                name: 'offerTitle',
                label: 'Offer title',
                type: 'text',
                required: true,
              },
              {
                name: 'productNumber',
                label: 'Product number',
                type: 'text',
                required: true,
              },
              {
                name: 'verdict',
                label: 'Verdict',
                type: 'choice',
                required: true,
                options: toOptions(['Same product', 'Different', 'Not sure']),
              },
              { name: 'note', label: 'Note', type: 'long-text' },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'match-rate',
      title: 'Match rate',
      intro: 'How much is matched automatically.',
      notes: [
        {
          heading: 'Barcodes',
          text: 'A missing barcode causes most manual work.',
        },
      ],
    },
    {
      page: 'create',
      name: 'propose-a-new-product',
      title: 'Propose a new product',
      intro: 'Nothing matches? Describe the new product.',
      submit: 'Propose it',
      done: 'Sent for review.',
    },
  ],
);
