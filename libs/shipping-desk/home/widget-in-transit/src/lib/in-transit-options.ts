/** What a market can choose about this widget. */
export interface InTransitOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const IN_TRANSIT_DEFAULTS: InTransitOptions = {
  title: 'In transit',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readInTransitOptions(
  options: Partial<InTransitOptions> = {},
): InTransitOptions {
  const chosen = { ...IN_TRANSIT_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
