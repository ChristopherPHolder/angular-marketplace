import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { KindRepositoryFake } from '@marketplace/core/kinds/testing';
import { ReviewRepository } from '@marketplace/entities/review/data-access';
import {
  Review,
  ReviewDraft,
  REVIEW_KIND,
} from '@marketplace/entities/review/model';
import { reviewMother } from './review.mother';

/** Keeps reviews in memory. Tell it what there is with `set()`. */
@Service({ autoProvided: false })
export class ReviewRepositoryFake extends KindRepositoryFake<
  Review,
  ReviewDraft
> {
  readonly kind = REVIEW_KIND;
  protected readonly mother = reviewMother;
}

export function provideReviewRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    ReviewRepositoryFake,
    { provide: ReviewRepository, useExisting: ReviewRepositoryFake },
  ]);
}
