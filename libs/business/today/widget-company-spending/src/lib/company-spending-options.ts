/** What a market can choose about this widget. */
export interface CompanySpendingOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const COMPANY_SPENDING_DEFAULTS: CompanySpendingOptions = {
  title: 'Company spending',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readCompanySpendingOptions(
  options: Partial<CompanySpendingOptions> = {},
): CompanySpendingOptions {
  const chosen = { ...COMPANY_SPENDING_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}
