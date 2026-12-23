/** What a market can choose about this widget. */
export interface WaitingPartsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const WAITING_PARTS_DEFAULTS: WaitingPartsOptions = {
  title: 'Waiting for parts',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readWaitingPartsOptions(
  options: Partial<WaitingPartsOptions> = {},
): WaitingPartsOptions {
  const chosen = { ...WAITING_PARTS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
