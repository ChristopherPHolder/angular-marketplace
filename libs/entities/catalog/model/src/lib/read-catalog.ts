import type { Catalog } from './catalog';
import { CATALOG_LANGUAGE_OPTIONS, CATALOG_STATUSES } from './catalog-options';
import { listOf, moment, object, oneOf, text } from './readers';

const read = object<Catalog>(
  {
    id: text,
    status: oneOf(CATALOG_STATUSES),
    name: text,
    listingIds: listOf(text),
    language: oneOf(CATALOG_LANGUAGE_OPTIONS),
    updatedAt: moment,
  },
  {
    summary: text,
    companyId: text,
    companyName: text,
    validUntil: moment,
  },
);

/**
 * Reads what arrived over the network. Without a part that is always there,
 * it is `undefined`, so nothing half-finished gets on a page.
 */
export function readCatalog(value: unknown): Catalog | undefined {
  return read(value);
}
