import {
  PayoutLoader,
  PayoutRepository,
} from '@marketplace/entities/payout/data-access';
import {
  PAYOUT_SPEED_OPTIONS,
  PAYOUT_STATUSES,
  Payout,
  payoutTitle,
} from '@marketplace/entities/payout/model';
import { recordData } from '@marketplace/records/parts/util';

/** How to load payouts, and what is worth knowing about each. */
export const payoutData = recordData<Payout>({
  loader: PayoutLoader,
  repository: PayoutRepository,
  label: 'Payout',
  failed: 'We couldn’t load the payouts',
  titleOf: payoutTitle,
  sort: '-createdAt',
  statuses: PAYOUT_STATUSES,
  choices: { status: PAYOUT_STATUSES, speed: PAYOUT_SPEED_OPTIONS },
  columns: [
    { name: 'status', label: 'Status', kind: 'status' },
    { name: 'gross', label: 'Sales', kind: 'money' },
    { name: 'speed', label: 'Speed', kind: 'choice' },
  ],
});
