import { KindViews } from '@marketplace/core/kinds/util';
import { Catalog, CATALOG_KIND } from '@marketplace/entities/catalog/model';
import { CatalogHighlight } from './catalog-highlight/catalog-highlight';

/** What only catalogs have, for the views and pages that all kinds share. */
export const CATALOG_VIEWS: KindViews<Catalog> = {
  kind: CATALOG_KIND,
  highlight: CatalogHighlight,
};
