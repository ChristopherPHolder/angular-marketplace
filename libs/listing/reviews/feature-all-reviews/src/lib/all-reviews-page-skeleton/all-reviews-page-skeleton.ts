import { Component } from '@angular/core';
import { ReviewSkeleton } from '@marketplace/entities/review/ui';

/** Keeps the place free while the list loads. */
@Component({
  selector: 'listing-all-reviews-page-skeleton',
  imports: [ReviewSkeleton],
  template: `<entity-review-skeleton like="row" [count]="6" />`,
})
export class AllReviewsPageSkeleton {}
