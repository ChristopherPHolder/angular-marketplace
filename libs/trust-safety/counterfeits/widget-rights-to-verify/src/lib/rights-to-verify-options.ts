/** What a market can choose about this widget. */
export interface RightsToVerifyOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const RIGHTS_TO_VERIFY_DEFAULTS: RightsToVerifyOptions = {
  title: 'Rights to verify',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readRightsToVerifyOptions(
  options: Partial<RightsToVerifyOptions> = {},
): RightsToVerifyOptions {
  const chosen = { ...RIGHTS_TO_VERIFY_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
