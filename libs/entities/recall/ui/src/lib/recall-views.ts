import { KindViews } from '@marketplace/core/kinds/util';
import { Recall, RECALL_KIND } from '@marketplace/entities/recall/model';
import { RecallHighlight } from './recall-highlight/recall-highlight';

/** What only recalls have, for the views and pages that all kinds share. */
export const RECALL_VIEWS: KindViews<Recall> = {
  kind: RECALL_KIND,
  highlight: RecallHighlight,
};
