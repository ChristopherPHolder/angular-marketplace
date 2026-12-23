import {
  CollectionCard,
  CollectionHighlight,
  CollectionInspector,
  CollectionLabel,
  CollectionRow,
  CollectionTile,
  CollectionWays,
} from '@marketplace/entities/collection/ui';
import { RecordViews } from '@marketplace/records/parts/util';

/** What draws collections. */
export const collectionViews: RecordViews = {
  input: 'collection',
  inputs: 'collections',
  ways: CollectionWays,
  row: CollectionRow,
  card: CollectionCard,
  label: CollectionLabel,
  inspector: CollectionInspector,
  looks: [CollectionLabel, CollectionHighlight, CollectionCard, CollectionTile],
};
