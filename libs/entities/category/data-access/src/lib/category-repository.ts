import { Service } from '@angular/core';
import { KindRepository } from '@marketplace/core/kinds/data-access';
import {
  Category,
  CategoryDraft,
  CATEGORY_KIND,
} from '@marketplace/entities/category/model';

/** The categories of the current market, from our own backend. */
@Service()
export class CategoryRepository extends KindRepository<
  Category,
  CategoryDraft
> {
  readonly kind = CATEGORY_KIND;
}
