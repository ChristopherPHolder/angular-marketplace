/** What a market can choose about this widget. */
export interface SpecificationsOptions {
  readonly title: string;
  /** Only these, by their name in the catalog. All of them without it. */
  readonly attributes: readonly string[];
  readonly whenEmpty: 'hide' | 'say';
}

export const SPECIFICATIONS_DEFAULTS: SpecificationsOptions = {
  title: 'Specifications',
  attributes: [],
  whenEmpty: 'hide',
};

/** Fills the gaps. */
export function readSpecificationsOptions(
  options: Partial<SpecificationsOptions> = {},
): SpecificationsOptions {
  return { ...SPECIFICATIONS_DEFAULTS, ...options };
}
