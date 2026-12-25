import { Service, inject } from '@angular/core';
import { KindStore } from '@marketplace/core/kinds/data-access';
import { Review, ReviewDraft } from '@marketplace/entities/review/model';
import {
  ReviewLoader,
  ReviewRepository,
} from '@marketplace/entities/review/data-access';

/** What buyers say afterwards. */
@Service()
export class ReviewsStore extends KindStore<Review, ReviewDraft> {
  protected readonly domain = 'listing/reviews';
  protected readonly loader = inject(ReviewLoader);
  protected readonly repository = inject(ReviewRepository);
  protected override readonly tells = [
    {
      on: 'create',
      topic: 'review.posted',
      text: 'New review: {what}',
      value: 'title',
    },
  ] as const;
}
