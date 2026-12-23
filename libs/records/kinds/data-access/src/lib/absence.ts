import {
  AbsenceLoader,
  AbsenceRepository,
} from '@marketplace/entities/absence/data-access';
import {
  ABSENCE_KIND_OPTIONS,
  ABSENCE_STATUSES,
  Absence,
  absenceTitle,
} from '@marketplace/entities/absence/model';
import { recordData } from '@marketplace/records/parts/util';

/** How to load absences, and what is worth knowing about each. */
export const absenceData = recordData<Absence>({
  loader: AbsenceLoader,
  repository: AbsenceRepository,
  label: 'Absence',
  failed: 'We couldn’t load the absences',
  titleOf: absenceTitle,
  sort: '-from',
  statuses: ABSENCE_STATUSES,
  choices: { status: ABSENCE_STATUSES, kind: ABSENCE_KIND_OPTIONS },
  columns: [
    { name: 'status', label: 'Status', kind: 'status' },
    { name: 'kind', label: 'Kind', kind: 'choice' },
    { name: 'from', label: 'First day', kind: 'date' },
  ],
});
