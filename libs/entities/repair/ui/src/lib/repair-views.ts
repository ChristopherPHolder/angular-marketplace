import { KindViews } from '@marketplace/core/kinds/util';
import { Repair, REPAIR_KIND } from '@marketplace/entities/repair/model';
import { RepairHighlight } from './repair-highlight/repair-highlight';

/** What only repairs have, for the views and pages that all kinds share. */
export const REPAIR_VIEWS: KindViews<Repair> = {
  kind: REPAIR_KIND,
  highlight: RepairHighlight,
};
