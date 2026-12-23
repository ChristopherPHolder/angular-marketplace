import {
  CollectionLoader,
  CollectionRepository,
} from '@marketplace/entities/collection/data-access';
import {
  COLLECTION_KIND_OPTIONS,
  COLLECTION_STATUSES,
  Collection,
  collectionTitle,
} from '@marketplace/entities/collection/model';
import { recordData } from '@marketplace/records/parts/util';

/** How to load collections, and what is worth knowing about each. */
export const collectionData = recordData<Collection>({
  loader: CollectionLoader,
  repository: CollectionRepository,
  label: 'Collection',
  failed: 'We couldn’t load the collections',
  titleOf: collectionTitle,
  sort: '-updatedAt',
  statuses: COLLECTION_STATUSES,
  choices: { status: COLLECTION_STATUSES, kind: COLLECTION_KIND_OPTIONS },
  columns: [
    { name: 'status', label: 'Status', kind: 'status' },
    { name: 'kind', label: 'Kind', kind: 'choice' },
    { name: 'updatedAt', label: 'Updated', kind: 'date' },
  ],
});
