/** What a market can choose about this widget. */
export interface NextWebinarOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const NEXT_WEBINAR_DEFAULTS: NextWebinarOptions = {
  title: 'New in the academy',
  count: 2,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readNextWebinarOptions(
  options: Partial<NextWebinarOptions> = {},
): NextWebinarOptions {
  const chosen = { ...NEXT_WEBINAR_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
