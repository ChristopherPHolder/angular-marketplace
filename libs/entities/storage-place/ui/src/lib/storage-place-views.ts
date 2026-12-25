import { KindViews } from '@marketplace/core/kinds/util';
import {
  StoragePlace,
  STORAGE_PLACE_KIND,
} from '@marketplace/entities/storage-place/model';
import { StoragePlaceHighlight } from './storage-place-highlight/storage-place-highlight';

/** What only storage places have, for the views and pages that all kinds share. */
export const STORAGE_PLACE_VIEWS: KindViews<StoragePlace> = {
  kind: STORAGE_PLACE_KIND,
  highlight: StoragePlaceHighlight,
};
