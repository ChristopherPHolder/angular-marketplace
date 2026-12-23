/** What a market can choose about this widget. */
export interface LinkedClaimsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const LINKED_CLAIMS_DEFAULTS: LinkedClaimsOptions = {
  title: 'Linked alerts',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readLinkedClaimsOptions(
  options: Partial<LinkedClaimsOptions> = {},
): LinkedClaimsOptions {
  const chosen = { ...LINKED_CLAIMS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}
