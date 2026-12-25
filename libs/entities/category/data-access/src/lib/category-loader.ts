import { Service, inject } from '@angular/core';
import { KindLoader } from '@marketplace/core/kinds/data-access';
import type { Category } from '@marketplace/entities/category/model';
import { CategoryRepository } from './category-repository';

/** Loads categories for a page, and follows what is asked for. */
@Service()
export class CategoryLoader extends KindLoader<Category> {
  protected readonly repository = inject(CategoryRepository);
}
