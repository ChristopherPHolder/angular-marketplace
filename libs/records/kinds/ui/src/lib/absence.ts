import {
  AbsenceCard,
  AbsenceHighlight,
  AbsenceInspector,
  AbsenceLabel,
  AbsenceRow,
  AbsenceWays,
} from '@marketplace/entities/absence/ui';
import { RecordViews } from '@marketplace/records/parts/util';

/** What draws absences. */
export const absenceViews: RecordViews = {
  input: 'absence',
  inputs: 'absences',
  ways: AbsenceWays,
  row: AbsenceRow,
  card: AbsenceCard,
  label: AbsenceLabel,
  inspector: AbsenceInspector,
  looks: [AbsenceLabel, AbsenceHighlight, AbsenceCard],
};
