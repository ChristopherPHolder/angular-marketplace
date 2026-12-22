/** What a market can choose about this widget. */
export interface SpecificationsOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const SPECIFICATIONS_DEFAULTS: SpecificationsOptions = {
  title: 'Specifications',
  whenEmpty: 'hide',
};

/** Fills the gaps. */
export function readSpecificationsOptions(
  options: Partial<SpecificationsOptions> = {},
): SpecificationsOptions {
  return { ...SPECIFICATIONS_DEFAULTS, ...options };
}
