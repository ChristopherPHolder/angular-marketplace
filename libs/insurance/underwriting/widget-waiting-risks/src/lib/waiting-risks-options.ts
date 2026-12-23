/** What a market can choose about this widget. */
export interface WaitingRisksOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const WAITING_RISKS_DEFAULTS: WaitingRisksOptions = {
  title: 'Risks waiting',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readWaitingRisksOptions(
  options: Partial<WaitingRisksOptions> = {},
): WaitingRisksOptions {
  const chosen = { ...WAITING_RISKS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
