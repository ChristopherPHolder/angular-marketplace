import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Category, CategoryDraft } from '@marketplace/entities/category/model';
import {
  CategoryLoader,
  CategoryRepository,
} from '@marketplace/entities/category/data-access';
import { ListingLoader } from '@marketplace/entities/listing/data-access';

/** What shoppers find first inside a category. */
@Service()
export class CategoryCurationStore extends KindStore<Category, CategoryDraft> {
  protected readonly domain = 'merchandising/category-curation';
  protected readonly loader = inject(CategoryLoader);
  protected readonly repository = inject(CategoryRepository);
  protected override readonly moves = ['visible', 'hidden'] as const;
  readonly listings = moreOf(ListingLoader);
  readonly listing = oneOf(ListingLoader);
}
