/** What a market can choose about this widget. */
export interface HedgedShareOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const HEDGED_SHARE_DEFAULTS: HedgedShareOptions = {
  title: 'Matched money',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readHedgedShareOptions(
  options: Partial<HedgedShareOptions> = {},
): HedgedShareOptions {
  return { ...HEDGED_SHARE_DEFAULTS, ...options };
}
