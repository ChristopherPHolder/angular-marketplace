import { describeKind } from '@marketplace/core/kinds/util';

import type { Catalog } from './catalog';
import { CATALOG_LANGUAGE_OPTIONS, CATALOG_STATUSES } from './catalog-options';

/** Everything the shared views, pages, stores and sources know about catalogs. */
export const CATALOG_KIND = describeKind<Catalog>({
  name: 'catalog',
  plural: 'catalogs',
  label: 'Catalog',
  labelMany: 'Catalogs',
  icon: 'file',
  title: 'name',
  sort: 'name',
  search: ['name', 'summary', 'companyName'],
  statuses: CATALOG_STATUSES,
  look: {
    subtitle: 'companyName',
    facts: ['listingIds', 'language', 'updatedAt'],
    text: 'summary',
    moment: 'updatedAt',
    highlighted: ['listingIds'],
  },
  fields: [
    { name: 'name', label: 'Name', kind: 'text' },
    { name: 'summary', label: 'In short', kind: 'long-text', optional: true },
    {
      name: 'companyId',
      label: 'Made for',
      kind: 'reference',
      optional: true,
      to: 'company',
      nameField: 'companyName',
    },
    { name: 'listingIds', label: 'What is in it', kind: 'list', to: 'listing' },
    {
      name: 'language',
      label: 'Language',
      kind: 'choice',
      options: CATALOG_LANGUAGE_OPTIONS,
    },
    { name: 'validUntil', label: 'Valid until', kind: 'date', optional: true },
    { name: 'updatedAt', label: 'Updated', kind: 'date', system: true },
  ],
});
