import type { Money } from '@marketplace/toolkit/money';
import type { Partner } from './partner';
import type { PartnerStatus } from './partner-options';

/** What to call one, in a list or a page title. */
export function partnerTitle(partner: Partner): string {
  return partner.name;
}

/** What may come after what. Whoever keeps it checks this again. */
const NEXT: Readonly<Record<PartnerStatus, readonly PartnerStatus[]>> = {
  applied: ['active', 'declined'],
  active: ['paused', 'ended'],
  paused: ['active', 'ended'],
  declined: ['active'],
  ended: [],
};

const OPEN: readonly PartnerStatus[] = ['applied', 'paused'];

export function nextPartnerStatuses({
  status,
}: Pick<Partner, 'status'>): readonly PartnerStatus[] {
  return NEXT[status];
}

/** Staying the same is always fine. */
export function canPartnerBecome(
  { status }: Pick<Partner, 'status'>,
  next: PartnerStatus,
): boolean {
  return status === next || NEXT[status].includes(next);
}

/** Whether somebody still has to do something, or something still happens by itself. */
export function isPartnerOpen({ status }: Pick<Partner, 'status'>): boolean {
  return OPEN.includes(status);
}

/** Earned, and not paid yet. Not everybody who looks is told. */
export function owedTo({
  earned,
  paid,
}: Pick<Partner, 'earned' | 'paid'>): Money | undefined {
  if (!earned || !paid) return undefined;
  return {
    ...earned,
    amount: Math.max(0, Math.round((earned.amount - paid.amount) * 100) / 100),
  };
}

export function partnerProblem({ commission }: Partner): string | undefined {
  return commission !== undefined && (commission < 0 || commission > 50)
    ? 'A share is between 0 and 50 percent'
    : undefined;
}
