/** What a market can choose about this widget. */
export interface SpecificationsOptions {
  readonly title: string;
}

export const SPECIFICATIONS_DEFAULTS: SpecificationsOptions = {
  title: 'Specifications',
};

/** Fills the gaps. */
export function readSpecificationsOptions(
  options: Partial<SpecificationsOptions> = {},
): SpecificationsOptions {
  return { ...SPECIFICATIONS_DEFAULTS, ...options };
}
