import { Service, inject } from '@angular/core';
import { KindStore } from '@marketplace/core/kinds/data-access';
import { Category, CategoryDraft } from '@marketplace/entities/category/model';
import {
  CategoryLoader,
  CategoryRepository,
} from '@marketplace/entities/category/data-access';

/** The way a market sorts what it has. */
@Service()
export class CategoriesStore extends KindStore<Category, CategoryDraft> {
  protected readonly domain = 'discovery/categories';
  protected readonly loader = inject(CategoryLoader);
  protected readonly repository = inject(CategoryRepository);
}
