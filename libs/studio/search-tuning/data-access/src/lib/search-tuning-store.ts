import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Category, CategoryDraft } from '@marketplace/entities/category/model';
import {
  CategoryLoader,
  CategoryRepository,
} from '@marketplace/entities/category/data-access';
import { ListingLoader } from '@marketplace/entities/listing/data-access';

/** What comes first. */
@Service()
export class SearchTuningStore extends KindStore<Category, CategoryDraft> {
  protected readonly domain = 'studio/search-tuning';
  protected readonly loader = inject(CategoryLoader);
  protected readonly repository = inject(CategoryRepository);
  readonly listings = moreOf(ListingLoader);
  readonly listing = oneOf(ListingLoader);
}
