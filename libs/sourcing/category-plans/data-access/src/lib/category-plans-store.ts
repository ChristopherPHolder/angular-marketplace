import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Category, CategoryDraft } from '@marketplace/entities/category/model';
import {
  CategoryLoader,
  CategoryRepository,
} from '@marketplace/entities/category/data-access';
import { GoalLoader } from '@marketplace/entities/goal/data-access';

/** How each kind of spend should be bought. */
@Service()
export class CategoryPlansStore extends KindStore<Category, CategoryDraft> {
  protected readonly domain = 'sourcing/category-plans';
  protected readonly loader = inject(CategoryLoader);
  protected readonly repository = inject(CategoryRepository);
  protected override readonly moves = ['hidden', 'visible'] as const;
  readonly goals = moreOf(GoalLoader);
  readonly goal = oneOf(GoalLoader);
}
