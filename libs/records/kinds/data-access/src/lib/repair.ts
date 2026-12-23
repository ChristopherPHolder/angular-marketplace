import {
  RepairLoader,
  RepairRepository,
} from '@marketplace/entities/repair/data-access';
import {
  REPAIR_STATUSES,
  Repair,
  repairTitle,
} from '@marketplace/entities/repair/model';
import { recordData } from '@marketplace/records/parts/util';

/** How to load repairs, and what is worth knowing about each. */
export const repairData = recordData<Repair>({
  loader: RepairLoader,
  repository: RepairRepository,
  label: 'Repair',
  failed: 'We couldn’t load the repairs',
  titleOf: repairTitle,
  sort: '-receivedAt',
  statuses: REPAIR_STATUSES,
  choices: { status: REPAIR_STATUSES },
  columns: [
    { name: 'status', label: 'Status', kind: 'status' },
    { name: 'estimate', label: 'Estimate', kind: 'money' },
    { name: 'receivedAt', label: 'Received', kind: 'date' },
  ],
});
