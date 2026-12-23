import {
  StoragePlaceCard,
  StoragePlaceHighlight,
  StoragePlaceInspector,
  StoragePlaceLabel,
  StoragePlaceRow,
  StoragePlaceTile,
  StoragePlaceWays,
} from '@marketplace/entities/storage-place/ui';
import { RecordViews } from '@marketplace/records/parts/util';

/** What draws storage places. */
export const storagePlaceViews: RecordViews = {
  input: 'storagePlace',
  inputs: 'storagePlaces',
  ways: StoragePlaceWays,
  row: StoragePlaceRow,
  card: StoragePlaceCard,
  label: StoragePlaceLabel,
  inspector: StoragePlaceInspector,
  looks: [
    StoragePlaceLabel,
    StoragePlaceHighlight,
    StoragePlaceCard,
    StoragePlaceTile,
  ],
};
