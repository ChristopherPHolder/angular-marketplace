import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { KindRepositoryFake } from '@marketplace/core/kinds/testing';
import { CategoryRepository } from '@marketplace/entities/category/data-access';
import {
  Category,
  CategoryDraft,
  CATEGORY_KIND,
} from '@marketplace/entities/category/model';
import { categoryMother } from './category.mother';

/** Keeps categories in memory. Tell it what there is with `set()`. */
@Service({ autoProvided: false })
export class CategoryRepositoryFake extends KindRepositoryFake<
  Category,
  CategoryDraft
> {
  readonly kind = CATEGORY_KIND;
  protected readonly mother = categoryMother;
}

export function provideCategoryRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    CategoryRepositoryFake,
    { provide: CategoryRepository, useExisting: CategoryRepositoryFake },
  ]);
}
