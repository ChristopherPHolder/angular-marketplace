import { KindViews } from '@marketplace/core/kinds/util';
import { Shift, SHIFT_KIND } from '@marketplace/entities/shift/model';
import { ShiftHighlight } from './shift-highlight/shift-highlight';

/** What only shifts have, for the views and pages that all kinds share. */
export const SHIFT_VIEWS: KindViews<Shift> = {
  kind: SHIFT_KIND,
  highlight: ShiftHighlight,
};
