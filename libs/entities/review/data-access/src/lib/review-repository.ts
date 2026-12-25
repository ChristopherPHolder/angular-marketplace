import { Service } from '@angular/core';
import { KindRepository } from '@marketplace/core/kinds/data-access';
import {
  Review,
  ReviewDraft,
  REVIEW_KIND,
} from '@marketplace/entities/review/model';

/** The reviews of the current market, from our own backend. */
@Service()
export class ReviewRepository extends KindRepository<Review, ReviewDraft> {
  readonly kind = REVIEW_KIND;
}
