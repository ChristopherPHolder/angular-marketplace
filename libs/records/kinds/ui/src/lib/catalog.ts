import {
  CatalogCard,
  CatalogHighlight,
  CatalogInspector,
  CatalogLabel,
  CatalogRow,
  CatalogWays,
} from '@marketplace/entities/catalog/ui';
import { RecordViews } from '@marketplace/records/parts/util';

/** What draws catalogs. */
export const catalogViews: RecordViews = {
  input: 'catalog',
  inputs: 'catalogs',
  ways: CatalogWays,
  row: CatalogRow,
  card: CatalogCard,
  label: CatalogLabel,
  inspector: CatalogInspector,
  looks: [CatalogLabel, CatalogHighlight, CatalogCard],
};
