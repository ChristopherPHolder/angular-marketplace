/** What a market can choose about this widget. */
export interface WaitingInStoreOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const WAITING_IN_STORE_DEFAULTS: WaitingInStoreOptions = {
  title: 'Waiting in store',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readWaitingInStoreOptions(
  options: Partial<WaitingInStoreOptions> = {},
): WaitingInStoreOptions {
  const chosen = { ...WAITING_IN_STORE_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
