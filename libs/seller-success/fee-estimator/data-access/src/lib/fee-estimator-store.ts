import { Service, inject } from '@angular/core';
import { KindStore } from '@marketplace/core/kinds/data-access';
import { Category, CategoryDraft } from '@marketplace/entities/category/model';
import {
  CategoryLoader,
  CategoryRepository,
} from '@marketplace/entities/category/data-access';

/** Knowing the costs before selling. */
@Service()
export class FeeEstimatorStore extends KindStore<Category, CategoryDraft> {
  protected readonly domain = 'seller-success/fee-estimator';
  protected readonly loader = inject(CategoryLoader);
  protected readonly repository = inject(CategoryRepository);
}
