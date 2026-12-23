/** What a market can choose about this widget. */
export interface WaitingCallersOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const WAITING_CALLERS_DEFAULTS: WaitingCallersOptions = {
  title: 'Callers waiting',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readWaitingCallersOptions(
  options: Partial<WaitingCallersOptions> = {},
): WaitingCallersOptions {
  const chosen = { ...WAITING_CALLERS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
