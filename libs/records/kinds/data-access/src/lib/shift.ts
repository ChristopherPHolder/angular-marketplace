import {
  ShiftLoader,
  ShiftRepository,
} from '@marketplace/entities/shift/data-access';
import {
  SHIFT_STATUSES,
  SHIFT_TEAM_OPTIONS,
  Shift,
  shiftTitle,
} from '@marketplace/entities/shift/model';
import { recordData } from '@marketplace/records/parts/util';

/** How to load shifts, and what is worth knowing about each. */
export const shiftData = recordData<Shift>({
  loader: ShiftLoader,
  repository: ShiftRepository,
  label: 'Shift',
  failed: 'We couldn’t load the shifts',
  titleOf: shiftTitle,
  sort: 'startsAt',
  statuses: SHIFT_STATUSES,
  choices: { status: SHIFT_STATUSES, team: SHIFT_TEAM_OPTIONS },
  columns: [
    { name: 'status', label: 'Status', kind: 'status' },
    { name: 'team', label: 'Team', kind: 'choice' },
    { name: 'startsAt', label: 'Starts', kind: 'date' },
  ],
});
