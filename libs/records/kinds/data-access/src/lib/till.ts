import {
  TillLoader,
  TillRepository,
} from '@marketplace/entities/till/data-access';
import {
  TILL_STATUSES,
  Till,
  tillTitle,
} from '@marketplace/entities/till/model';
import { recordData } from '@marketplace/records/parts/util';

/** How to load tills, and what is worth knowing about each. */
export const tillData = recordData<Till>({
  loader: TillLoader,
  repository: TillRepository,
  label: 'Till',
  failed: 'We couldn’t load the tills',
  titleOf: tillTitle,
  sort: 'name',
  statuses: TILL_STATUSES,
  choices: { status: TILL_STATUSES },
  columns: [
    { name: 'status', label: 'Status', kind: 'status' },
    { name: 'float', label: 'Change at the start', kind: 'money' },
    { name: 'openedAt', label: 'Opened', kind: 'date' },
  ],
});
