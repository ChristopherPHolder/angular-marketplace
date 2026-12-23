/** What a market can choose about this widget. */
export interface BlockedLoginsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const BLOCKED_LOGINS_DEFAULTS: BlockedLoginsOptions = {
  title: 'Blocked accounts',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readBlockedLoginsOptions(
  options: Partial<BlockedLoginsOptions> = {},
): BlockedLoginsOptions {
  const chosen = { ...BLOCKED_LOGINS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
