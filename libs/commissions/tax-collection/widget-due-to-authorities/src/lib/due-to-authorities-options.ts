/** What a market can choose about this widget. */
export interface DueToAuthoritiesOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const DUE_TO_AUTHORITIES_DEFAULTS: DueToAuthoritiesOptions = {
  title: 'Due to authorities',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readDueToAuthoritiesOptions(
  options: Partial<DueToAuthoritiesOptions> = {},
): DueToAuthoritiesOptions {
  const chosen = { ...DUE_TO_AUTHORITIES_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}
