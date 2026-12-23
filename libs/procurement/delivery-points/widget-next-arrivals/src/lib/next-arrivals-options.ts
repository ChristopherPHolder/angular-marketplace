/** What a market can choose about this widget. */
export interface NextArrivalsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const NEXT_ARRIVALS_DEFAULTS: NextArrivalsOptions = {
  title: 'Where the next deliveries go',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readNextArrivalsOptions(
  options: Partial<NextArrivalsOptions> = {},
): NextArrivalsOptions {
  const chosen = { ...NEXT_ARRIVALS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}
