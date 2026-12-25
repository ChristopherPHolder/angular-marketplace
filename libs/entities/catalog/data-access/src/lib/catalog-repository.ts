import { Service } from '@angular/core';
import { KindRepository } from '@marketplace/core/kinds/data-access';
import {
  Catalog,
  CatalogDraft,
  CATALOG_KIND,
} from '@marketplace/entities/catalog/model';

/** The catalogs of the current market, from our own backend. */
@Service()
export class CatalogRepository extends KindRepository<Catalog, CatalogDraft> {
  readonly kind = CATALOG_KIND;
}
