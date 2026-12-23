/** What a market can choose about this widget. */
export interface AwardedValueOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const AWARDED_VALUE_DEFAULTS: AwardedValueOptions = {
  title: 'Value awarded',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readAwardedValueOptions(
  options: Partial<AwardedValueOptions> = {},
): AwardedValueOptions {
  return { ...AWARDED_VALUE_DEFAULTS, ...options };
}
