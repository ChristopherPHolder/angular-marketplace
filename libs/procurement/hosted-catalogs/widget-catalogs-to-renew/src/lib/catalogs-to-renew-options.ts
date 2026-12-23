/** What a market can choose about this widget. */
export interface CatalogsToRenewOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const CATALOGS_TO_RENEW_DEFAULTS: CatalogsToRenewOptions = {
  title: 'Catalogs to renew',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readCatalogsToRenewOptions(
  options: Partial<CatalogsToRenewOptions> = {},
): CatalogsToRenewOptions {
  const chosen = { ...CATALOGS_TO_RENEW_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
