import { ResourceRef, Service, inject } from '@angular/core';
import { ListRequest, Page } from '@marketplace/core/api/util';
import { CollectionLoader } from '@marketplace/entities/collection/data-access';
import { Collection } from '@marketplace/entities/collection/model';
import { CompanyLoader } from '@marketplace/entities/company/data-access';
import { Company } from '@marketplace/entities/company/model';

/** Finds what the brand stores of a page show. */
@Service()
export class BrandStoresStore {
  private readonly companiesLoader = inject(CompanyLoader);
  private readonly collectionsLoader = inject(CollectionLoader);

  companies(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Company> | undefined> {
    return this.companiesLoader.list(request);
  }

  company(id: () => string | undefined): ResourceRef<Company | undefined> {
    return this.companiesLoader.one(id);
  }

  collections(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Collection> | undefined> {
    return this.collectionsLoader.list(request);
  }

  collection(
    id: () => string | undefined,
  ): ResourceRef<Collection | undefined> {
    return this.collectionsLoader.one(id);
  }
}
