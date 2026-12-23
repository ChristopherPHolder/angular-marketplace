import type { Claim } from './claim';
import type { ClaimStatus } from './claim-options';

/** What to call one, in a list or a page title. */
export function claimTitle(claim: Claim): string {
  return claim.subject;
}

/** What may come after what. Whoever keeps it checks this again. */
const NEXT: Readonly<Record<ClaimStatus, readonly ClaimStatus[]>> = {
  open: ['waiting-for-seller', 'waiting-for-buyer', 'decided', 'withdrawn'],
  'waiting-for-seller': ['waiting-for-buyer', 'escalated', 'decided'],
  'waiting-for-buyer': [
    'waiting-for-seller',
    'escalated',
    'decided',
    'withdrawn',
  ],
  escalated: ['waiting-for-seller', 'waiting-for-buyer', 'decided'],
  decided: [],
  withdrawn: [],
};

const OPEN: readonly ClaimStatus[] = [
  'open',
  'waiting-for-seller',
  'waiting-for-buyer',
  'escalated',
];

export function nextClaimStatuses({
  status,
}: Pick<Claim, 'status'>): readonly ClaimStatus[] {
  return NEXT[status];
}

/** Staying the same is always fine. */
export function canClaimBecome(
  { status }: Pick<Claim, 'status'>,
  next: ClaimStatus,
): boolean {
  return status === next || NEXT[status].includes(next);
}

/** Whether somebody still has to do something, or something still happens by itself. */
export function isClaimOpen({ status }: Pick<Claim, 'status'>): boolean {
  return OPEN.includes(status);
}

/** Who has to do something next. */
export function whoseTurn({
  status,
}: Pick<Claim, 'status'>): 'buyer' | 'seller' | 'us' | 'nobody' {
  switch (status) {
    case 'open':
    case 'waiting-for-seller':
      return 'seller';
    case 'waiting-for-buyer':
      return 'buyer';
    case 'escalated':
      return 'us';
    default:
      return 'nobody';
  }
}

/** Less than a day left, or already too late. */
export function isClaimUrgent(claim: Claim, now = new Date()): boolean {
  return (
    isClaimOpen(claim) &&
    Date.parse(claim.answerBy) - now.getTime() < 86_400_000
  );
}
