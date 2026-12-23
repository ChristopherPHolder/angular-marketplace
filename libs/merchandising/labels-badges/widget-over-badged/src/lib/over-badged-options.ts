/** What a market can choose about this widget. */
export interface OverBadgedOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const OVER_BADGED_DEFAULTS: OverBadgedOptions = {
  title: 'Badges used the most',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readOverBadgedOptions(
  options: Partial<OverBadgedOptions> = {},
): OverBadgedOptions {
  return { ...OVER_BADGED_DEFAULTS, ...options };
}
