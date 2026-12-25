import { KindViews } from '@marketplace/core/kinds/util';
import { Review, REVIEW_KIND } from '@marketplace/entities/review/model';
import { ReviewHighlight } from './review-highlight/review-highlight';

/** What only reviews have, for the views and pages that all kinds share. */
export const REVIEW_VIEWS: KindViews<Review> = {
  kind: REVIEW_KIND,
  highlight: ReviewHighlight,
};
