import { Service, inject } from '@angular/core';
import { KindLoader } from '@marketplace/core/kinds/data-access';
import type { Review } from '@marketplace/entities/review/model';
import { ReviewRepository } from './review-repository';

/** Loads reviews for a page, and follows what is asked for. */
@Service()
export class ReviewLoader extends KindLoader<Review> {
  protected readonly repository = inject(ReviewRepository);
}
