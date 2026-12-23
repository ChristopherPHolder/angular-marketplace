/** What a market can choose about this widget. */
export interface GapsClosedOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const GAPS_CLOSED_DEFAULTS: GapsClosedOptions = {
  title: 'Gaps closed',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readGapsClosedOptions(
  options: Partial<GapsClosedOptions> = {},
): GapsClosedOptions {
  return { ...GAPS_CLOSED_DEFAULTS, ...options };
}
