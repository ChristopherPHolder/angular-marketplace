/** What a market can choose about this widget. */
export interface SessionLengthOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const SESSION_LENGTH_DEFAULTS: SessionLengthOptions = {
  title: 'Sessions by kind',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readSessionLengthOptions(
  options: Partial<SessionLengthOptions> = {},
): SessionLengthOptions {
  const chosen = { ...SESSION_LENGTH_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}
