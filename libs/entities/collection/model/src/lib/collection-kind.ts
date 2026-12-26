import { describeKind } from '@marketplace/core/kinds/util';

import type { Collection } from './collection';
import {
  COLLECTION_KIND_OPTIONS,
  COLLECTION_STATUSES,
} from './collection-options';

/** Everything the shared views, pages, stores and sources know about collections. */
export const COLLECTION_KIND = describeKind<Collection>({
  name: 'collection',
  plural: 'collections',
  label: 'Collection',
  labelMany: 'Collections',
  icon: 'bookmark',
  title: 'name',
  sort: '-updatedAt',
  search: ['name', 'description', 'curator'],
  statuses: COLLECTION_STATUSES,
  look: {
    image: 'cover',
    subtitle: 'curator',
    facts: ['kind', 'followers', 'updatedAt'],
    text: 'description',
    moment: 'updatedAt',
    words: { name: 'description' },
    highlighted: ['listingIds', 'followers'],
    usual: 'published',
  },
  home: 'discovery/collections/collection',
  fields: [
    { name: 'name', label: 'Name', kind: 'text' },
    {
      name: 'description',
      label: 'Description',
      kind: 'long-text',
      optional: true,
    },
    { name: 'cover', label: 'Cover picture', kind: 'picture', optional: true },
    { name: 'curator', label: 'Picked by', kind: 'text' },
    {
      name: 'kind',
      label: 'Kind',
      kind: 'choice',
      options: COLLECTION_KIND_OPTIONS,
      isInternal: true,
    },
    {
      name: 'listingIds',
      label: 'Listings',
      kind: 'list',
      to: 'listing',
      isInternal: true,
    },
    { name: 'followers', label: 'Followers', kind: 'number', system: true },
    {
      name: 'featured',
      label: 'On the home page',
      kind: 'flag',
      isInternal: true,
    },
    { name: 'updatedAt', label: 'Updated', kind: 'date', system: true },
  ],
});
