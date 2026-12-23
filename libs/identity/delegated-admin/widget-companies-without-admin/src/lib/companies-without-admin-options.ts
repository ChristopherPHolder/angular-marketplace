/** What a market can choose about this widget. */
export interface CompaniesWithoutAdminOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const COMPANIES_WITHOUT_ADMIN_DEFAULTS: CompaniesWithoutAdminOptions = {
  title: 'Companies without admin',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readCompaniesWithoutAdminOptions(
  options: Partial<CompaniesWithoutAdminOptions> = {},
): CompaniesWithoutAdminOptions {
  const chosen = { ...COMPANIES_WITHOUT_ADMIN_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
