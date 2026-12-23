/** What a market can choose about this widget. */
export interface ConfidentMatchesOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const CONFIDENT_MATCHES_DEFAULTS: ConfidentMatchesOptions = {
  title: 'Matched and approved',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readConfidentMatchesOptions(
  options: Partial<ConfidentMatchesOptions> = {},
): ConfidentMatchesOptions {
  return { ...CONFIDENT_MATCHES_DEFAULTS, ...options };
}
