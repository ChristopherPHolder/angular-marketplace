/** What a market can choose about this widget. */
export interface UnansweredOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const UNANSWERED_DEFAULTS: UnansweredOptions = {
  title: 'Unanswered',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readUnansweredOptions(
  options: Partial<UnansweredOptions> = {},
): UnansweredOptions {
  const chosen = { ...UNANSWERED_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
