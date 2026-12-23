import {
  ClaimLoader,
  ClaimRepository,
} from '@marketplace/entities/claim/data-access';
import {
  CLAIM_REASON_OPTIONS,
  CLAIM_STATUSES,
  CLAIM_WISH_OPTIONS,
  Claim,
  claimTitle,
} from '@marketplace/entities/claim/model';
import { recordData } from '@marketplace/records/parts/util';

/** How to load claims, and what is worth knowing about each. */
export const claimData = recordData<Claim>({
  loader: ClaimLoader,
  repository: ClaimRepository,
  label: 'Claim',
  failed: 'We couldn’t load the claims',
  titleOf: claimTitle,
  sort: '-openedAt',
  statuses: CLAIM_STATUSES,
  choices: {
    status: CLAIM_STATUSES,
    reason: CLAIM_REASON_OPTIONS,
    wish: CLAIM_WISH_OPTIONS,
  },
  columns: [
    { name: 'status', label: 'Status', kind: 'status' },
    { name: 'amount', label: 'Amount', kind: 'money' },
    { name: 'reason', label: 'Reason', kind: 'choice' },
  ],
});
