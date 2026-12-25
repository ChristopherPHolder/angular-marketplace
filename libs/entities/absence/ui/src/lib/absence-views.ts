import { KindViews } from '@marketplace/core/kinds/util';
import { Absence, ABSENCE_KIND } from '@marketplace/entities/absence/model';
import { AbsenceHighlight } from './absence-highlight/absence-highlight';

/** What only absences have, for the views and pages that all kinds share. */
export const ABSENCE_VIEWS: KindViews<Absence> = {
  kind: ABSENCE_KIND,
  highlight: AbsenceHighlight,
};
