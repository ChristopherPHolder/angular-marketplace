import { KindViews } from '@marketplace/core/kinds/util';
import {
  Collection,
  COLLECTION_KIND,
} from '@marketplace/entities/collection/model';
import { CollectionHighlight } from './collection-highlight/collection-highlight';

/** What only collections have, for the views and pages that all kinds share. */
export const COLLECTION_VIEWS: KindViews<Collection> = {
  kind: COLLECTION_KIND,
  highlight: CollectionHighlight,
  hasWidgets: true,
};
