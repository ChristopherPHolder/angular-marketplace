import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Catalog, CatalogDraft } from '@marketplace/entities/catalog/model';
import {
  CatalogLoader,
  CatalogRepository,
} from '@marketplace/entities/catalog/data-access';
import { CompanyLoader } from '@marketplace/entities/company/data-access';

/** Catalogs each account is allowed to see. */
@Service()
export class CatalogsStore extends KindStore<Catalog, CatalogDraft> {
  protected readonly domain = 'contract-pricing/catalogs';
  protected readonly loader = inject(CatalogLoader);
  protected readonly repository = inject(CatalogRepository);
  readonly companies = moreOf(CompanyLoader);
  readonly company = oneOf(CompanyLoader);
}
