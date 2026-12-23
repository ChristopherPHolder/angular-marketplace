/** What a market can choose about this widget. */
export interface RecipientCountOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const RECIPIENT_COUNT_DEFAULTS: RecipientCountOptions = {
  title: 'Recipients by channel',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readRecipientCountOptions(
  options: Partial<RecipientCountOptions> = {},
): RecipientCountOptions {
  const chosen = { ...RECIPIENT_COUNT_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}
