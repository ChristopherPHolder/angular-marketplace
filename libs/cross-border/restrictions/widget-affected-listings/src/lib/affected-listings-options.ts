/** What a market can choose about this widget. */
export interface AffectedListingsOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const AFFECTED_LISTINGS_DEFAULTS: AffectedListingsOptions = {
  title: 'Affected listings',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readAffectedListingsOptions(
  options: Partial<AffectedListingsOptions> = {},
): AffectedListingsOptions {
  return { ...AFFECTED_LISTINGS_DEFAULTS, ...options };
}
