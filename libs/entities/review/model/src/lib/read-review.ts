import type { Review } from './review';
import { REVIEW_STATUSES } from './review-options';
import {
  flag,
  listOf,
  moment,
  number,
  object,
  oneOf,
  picture,
  text,
} from './readers';

const read = object<Review>(
  {
    id: text,
    status: oneOf(REVIEW_STATUSES),
    rating: number,
    title: text,
    text: text,
    authorId: text,
    authorName: text,
    listingId: text,
    listingName: text,
    sellerId: text,
    sellerName: text,
    pictures: listOf(picture),
    verified: flag,
    helpful: number,
    writtenAt: moment,
  },
  {
    answer: text,
  },
);

/**
 * Reads what arrived over the network. Without a part that is always there,
 * it is `undefined`, so nothing half-finished gets on a page.
 */
export function readReview(value: unknown): Review | undefined {
  return read(value);
}
