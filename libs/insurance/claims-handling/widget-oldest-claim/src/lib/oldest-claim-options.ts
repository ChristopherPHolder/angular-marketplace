/** What a market can choose about this widget. */
export interface OldestClaimOptions {
  readonly title: string;
  readonly link: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const OLDEST_CLAIM_DEFAULTS: OldestClaimOptions = {
  title: 'Oldest claim',
  link: 'Open the claim',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readOldestClaimOptions(
  options: Partial<OldestClaimOptions> = {},
): OldestClaimOptions {
  return { ...OLDEST_CLAIM_DEFAULTS, ...options };
}
