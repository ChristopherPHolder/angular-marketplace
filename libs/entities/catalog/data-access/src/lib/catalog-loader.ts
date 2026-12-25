import { Service, inject } from '@angular/core';
import { KindLoader } from '@marketplace/core/kinds/data-access';
import type { Catalog } from '@marketplace/entities/catalog/model';
import { CatalogRepository } from './catalog-repository';

/** Loads catalogs for a page, and follows what is asked for. */
@Service()
export class CatalogLoader extends KindLoader<Catalog> {
  protected readonly repository = inject(CatalogRepository);
}
