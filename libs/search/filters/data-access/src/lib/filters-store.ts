import { Service, inject } from '@angular/core';
import { KindStore } from '@marketplace/core/kinds/data-access';
import { Category, CategoryDraft } from '@marketplace/entities/category/model';
import {
  CategoryLoader,
  CategoryRepository,
} from '@marketplace/entities/category/data-access';

/** How a search gets narrower. */
@Service()
export class FiltersStore extends KindStore<Category, CategoryDraft> {
  protected readonly domain = 'search/filters';
  protected readonly loader = inject(CategoryLoader);
  protected readonly repository = inject(CategoryRepository);
}
