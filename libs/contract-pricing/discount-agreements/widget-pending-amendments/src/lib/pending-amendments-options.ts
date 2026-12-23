/** What a market can choose about this widget. */
export interface PendingAmendmentsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const PENDING_AMENDMENTS_DEFAULTS: PendingAmendmentsOptions = {
  title: 'Changes to sign',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readPendingAmendmentsOptions(
  options: Partial<PendingAmendmentsOptions> = {},
): PendingAmendmentsOptions {
  const chosen = { ...PENDING_AMENDMENTS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
