import {
  LotLoader,
  LotRepository,
} from '@marketplace/entities/lot/data-access';
import { LOT_STATUSES, Lot, lotTitle } from '@marketplace/entities/lot/model';
import { recordData } from '@marketplace/records/parts/util';

/** How to load lots, and what is worth knowing about each. */
export const lotData = recordData<Lot>({
  loader: LotLoader,
  repository: LotRepository,
  label: 'Lot',
  failed: 'We couldn’t load the lots',
  titleOf: lotTitle,
  sort: 'number',
  statuses: LOT_STATUSES,
  choices: { status: LOT_STATUSES },
  columns: [
    { name: 'status', label: 'Status', kind: 'status' },
    { name: 'estimate', label: 'Estimate', kind: 'money' },
    { name: 'closesAt', label: 'Closes', kind: 'date' },
  ],
});
