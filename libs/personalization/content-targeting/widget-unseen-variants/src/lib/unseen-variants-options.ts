/** What a market can choose about this widget. */
export interface UnseenVariantsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const UNSEEN_VARIANTS_DEFAULTS: UnseenVariantsOptions = {
  title: 'Unseen variants',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readUnseenVariantsOptions(
  options: Partial<UnseenVariantsOptions> = {},
): UnseenVariantsOptions {
  const chosen = { ...UNSEEN_VARIANTS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
