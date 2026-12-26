import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Category, CategoryDraft } from '@marketplace/entities/category/model';
import {
  CategoryLoader,
  CategoryRepository,
} from '@marketplace/entities/category/data-access';
import { SegmentLoader } from '@marketplace/entities/segment/data-access';

/** What people like, by category. */
@Service()
export class AffinitiesStore extends KindStore<Category, CategoryDraft> {
  protected readonly domain = 'personalization/affinities';
  protected readonly loader = inject(CategoryLoader);
  protected readonly repository = inject(CategoryRepository);
  protected override readonly moves = ['hidden', 'visible'] as const;
  readonly segments = moreOf(SegmentLoader);
  readonly segment = oneOf(SegmentLoader);
}
