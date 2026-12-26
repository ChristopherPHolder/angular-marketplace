import { Service, inject } from '@angular/core';
import { KindStore } from '@marketplace/core/kinds/data-access';
import { Category, CategoryDraft } from '@marketplace/entities/category/model';
import {
  CategoryLoader,
  CategoryRepository,
} from '@marketplace/entities/category/data-access';
import { CategoriesStore } from '@marketplace/discovery/categories/data-access';

/** What people look for right now. */
@Service()
export class TrendsStore extends KindStore<Category, CategoryDraft> {
  protected readonly domain = 'discovery/trends';
  protected readonly loader = inject(CategoryLoader);
  protected readonly repository = inject(CategoryRepository);
  protected override readonly leavesTracesIn = [inject(CategoriesStore)];
}
