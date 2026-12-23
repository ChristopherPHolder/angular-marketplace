import {
  ReviewLoader,
  ReviewRepository,
} from '@marketplace/entities/review/data-access';
import {
  REVIEW_STATUSES,
  Review,
  reviewTitle,
} from '@marketplace/entities/review/model';
import { recordData } from '@marketplace/records/parts/util';

/** How to load reviews, and what is worth knowing about each. */
export const reviewData = recordData<Review>({
  loader: ReviewLoader,
  repository: ReviewRepository,
  label: 'Review',
  failed: 'We couldn’t load the reviews',
  titleOf: reviewTitle,
  sort: '-writtenAt',
  statuses: REVIEW_STATUSES,
  choices: { status: REVIEW_STATUSES },
  columns: [
    { name: 'status', label: 'Status', kind: 'status' },
    { name: 'writtenAt', label: 'Written', kind: 'date' },
    { name: 'rating', label: 'Rating', kind: 'rating' },
  ],
});
