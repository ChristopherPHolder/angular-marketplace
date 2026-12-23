/** What a market can choose about this widget. */
export interface CompanySwitcherOptions {
  readonly title: string;
}

export const COMPANY_SWITCHER_DEFAULTS: CompanySwitcherOptions = {
  title: 'Switch company',
};

/** Fills the gaps. */
export function readCompanySwitcherOptions(
  options: Partial<CompanySwitcherOptions> = {},
): CompanySwitcherOptions {
  return { ...COMPANY_SWITCHER_DEFAULTS, ...options };
}
