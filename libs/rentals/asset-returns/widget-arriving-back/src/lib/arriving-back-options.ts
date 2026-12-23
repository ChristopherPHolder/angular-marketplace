/** What a market can choose about this widget. */
export interface ArrivingBackOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const ARRIVING_BACK_DEFAULTS: ArrivingBackOptions = {
  title: 'Arriving back',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readArrivingBackOptions(
  options: Partial<ArrivingBackOptions> = {},
): ArrivingBackOptions {
  const chosen = { ...ARRIVING_BACK_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
