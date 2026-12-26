import { describeKind } from '@marketplace/core/kinds/util';

import type { Review } from './review';
import { REVIEW_STATUSES } from './review-options';

/** Everything the shared views, pages, stores and sources know about reviews. */
export const REVIEW_KIND = describeKind<Review>({
  name: 'review',
  plural: 'reviews',
  label: 'Review',
  labelMany: 'Reviews',
  icon: 'star',
  title: 'title',
  sort: '-writtenAt',
  search: ['title', 'text', 'authorName', 'listingName'],
  statuses: REVIEW_STATUSES,
  filterValues: ({ rating, pictures }) => ({
    stars: Math.round(rating),
    withPictures: pictures.length > 0,
  }),
  look: {
    subtitle: 'authorName',
    facts: ['rating', 'listingName', 'helpful'],
    text: 'text',
    moment: 'writtenAt',
    words: { name: 'text' },
    highlighted: ['rating', 'sellerName', 'verified', 'answer'],
    usual: 'published',
  },
  fields: [
    { name: 'rating', label: 'Rating', kind: 'rating' },
    { name: 'title', label: 'Title', kind: 'text' },
    { name: 'text', label: 'Review', kind: 'long-text' },
    {
      name: 'authorId',
      label: 'Written by',
      kind: 'reference',
      to: 'user',
      nameField: 'authorName',
      isOwner: true,
    },
    {
      name: 'listingId',
      label: 'About',
      kind: 'reference',
      to: 'listing',
      nameField: 'listingName',
      home: 'listing/details',
    },
    {
      name: 'sellerId',
      label: 'Seller',
      kind: 'reference',
      to: 'seller',
      nameField: 'sellerName',
      home: 'listing/sellers',
    },
    { name: 'pictures', label: 'Pictures', kind: 'pictures' },
    { name: 'verified', label: 'Bought here', kind: 'flag', system: true },
    {
      name: 'helpful',
      label: 'Found helpful',
      kind: 'number',
      system: true,
      isInternal: true,
    },
    {
      name: 'answer',
      label: 'Answer of the seller',
      kind: 'long-text',
      optional: true,
      asks: 'never',
    },
    { name: 'writtenAt', label: 'Written', kind: 'date', system: true },
  ],
});
