import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Course, CourseDraft } from '@marketplace/entities/course/model';
import {
  CourseLoader,
  CourseRepository,
} from '@marketplace/entities/course/data-access';
import { SellerLoader } from '@marketplace/entities/seller/data-access';

/** Learning to sell better. */
@Service()
export class AcademyStore extends KindStore<Course, CourseDraft> {
  protected readonly domain = 'seller-success/academy';
  protected readonly loader = inject(CourseLoader);
  protected readonly repository = inject(CourseRepository);
  protected override readonly moves = ['published', 'archived'] as const;
  readonly sellers = moreOf(SellerLoader);
  readonly seller = oneOf(SellerLoader);
}
