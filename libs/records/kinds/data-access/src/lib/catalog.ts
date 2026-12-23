import {
  CatalogLoader,
  CatalogRepository,
} from '@marketplace/entities/catalog/data-access';
import {
  CATALOG_LANGUAGE_OPTIONS,
  CATALOG_STATUSES,
  Catalog,
  catalogTitle,
} from '@marketplace/entities/catalog/model';
import { recordData } from '@marketplace/records/parts/util';

/** How to load catalogs, and what is worth knowing about each. */
export const catalogData = recordData<Catalog>({
  loader: CatalogLoader,
  repository: CatalogRepository,
  label: 'Catalog',
  failed: 'We couldn’t load the catalogs',
  titleOf: catalogTitle,
  sort: 'name',
  statuses: CATALOG_STATUSES,
  choices: { status: CATALOG_STATUSES, language: CATALOG_LANGUAGE_OPTIONS },
  columns: [
    { name: 'status', label: 'Status', kind: 'status' },
    { name: 'language', label: 'Language', kind: 'choice' },
    { name: 'updatedAt', label: 'Updated', kind: 'date' },
  ],
});
