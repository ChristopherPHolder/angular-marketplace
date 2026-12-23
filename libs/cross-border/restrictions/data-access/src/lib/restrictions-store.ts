import { ResourceRef, Service, inject } from '@angular/core';
import { ListRequest, Page } from '@marketplace/core/api/util';
import { CategoryLoader } from '@marketplace/entities/category/data-access';
import { Category } from '@marketplace/entities/category/model';
import { PolicyLoader } from '@marketplace/entities/policy/data-access';
import { Policy } from '@marketplace/entities/policy/model';

/** Finds what the restrictions of a page show. */
@Service()
export class RestrictionsStore {
  private readonly policiesLoader = inject(PolicyLoader);
  private readonly categoriesLoader = inject(CategoryLoader);

  policies(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Policy> | undefined> {
    return this.policiesLoader.list(request);
  }

  policy(id: () => string | undefined): ResourceRef<Policy | undefined> {
    return this.policiesLoader.one(id);
  }

  categories(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Category> | undefined> {
    return this.categoriesLoader.list(request);
  }

  category(id: () => string | undefined): ResourceRef<Category | undefined> {
    return this.categoriesLoader.one(id);
  }
}
