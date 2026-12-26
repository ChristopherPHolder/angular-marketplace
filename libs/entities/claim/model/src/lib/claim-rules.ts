import type { Claim } from './claim';
import { CLAIM_KIND } from './claim-kind';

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
    CLAIM_KIND.isOpen(claim) &&
    Date.parse(claim.answerBy) - now.getTime() < 86_400_000
  );
}
