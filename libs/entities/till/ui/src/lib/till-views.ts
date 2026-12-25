import { KindViews } from '@marketplace/core/kinds/util';
import { Till, TILL_KIND } from '@marketplace/entities/till/model';
import { TillHighlight } from './till-highlight/till-highlight';

/** What only tills have, for the views and pages that all kinds share. */
export const TILL_VIEWS: KindViews<Till> = {
  kind: TILL_KIND,
  highlight: TillHighlight,
};
