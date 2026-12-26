import { Service, inject } from '@angular/core';
import { KindStore } from '@marketplace/core/kinds/data-access';
import { Category, CategoryDraft } from '@marketplace/entities/category/model';
import {
  CategoryLoader,
  CategoryRepository,
} from '@marketplace/entities/category/data-access';

/** What somebody asks for. */
@Service()
export class QueryStore extends KindStore<Category, CategoryDraft> {
  protected readonly domain = 'search/query';
  protected readonly loader = inject(CategoryLoader);
  protected readonly repository = inject(CategoryRepository);
}
