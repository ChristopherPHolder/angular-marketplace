/** What a market can choose about this widget. */
export interface SentTodayOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const SENT_TODAY_DEFAULTS: SentTodayOptions = {
  title: 'Sent by channel',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readSentTodayOptions(
  options: Partial<SentTodayOptions> = {},
): SentTodayOptions {
  const chosen = { ...SENT_TODAY_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}
