export interface CompanyNumber {
  readonly value: number;
  /** `money`, `%` or a word such as `cities`. Empty for a plain number. */
  readonly unit?: string;
  /** What is counted. */
  readonly label: string;
  /** How it was counted, or what it means. */
  readonly note?: string;
}

/** What a market can choose about this widget. */
export interface CompanyInNumbersOptions {
  readonly heading: string;
  readonly numbers: readonly CompanyNumber[];
  /** The day the numbers are from, such as `2026-06-30`. */
  readonly countedOn: string;
  /** How often something happens per hour, on average. 0 leaves the sentence out. */
  readonly perHour: number;
  /** Says what happened since the page is open, with `{count}`. */
  readonly paceText: string;
}

export const COMPANY_IN_NUMBERS_DEFAULTS: CompanyInNumbersOptions = {
  heading: '{company} in numbers',
  numbers: [
    {
      value: 2_400_000,
      label: 'things found another owner',
      note: 'Sold and not sent back, since the first day',
    },
    {
      value: 96,
      unit: '%',
      label: 'of buyers would buy here again',
      note: 'Asked four weeks after they paid',
    },
    {
      value: 41_000,
      label: 'people and shops sell here',
      note: 'With at least one sale in the last twelve months',
    },
    { value: 380, label: 'of us work on it', note: 'In four cities' },
  ],
  countedOn: '2026-06-30',
  perHour: 110,
  paceText: 'Since you opened this page, about {count} more found a new owner.',
};

/** Fills the gaps. */
export function readCompanyInNumbersOptions(
  options: Partial<CompanyInNumbersOptions> = {},
): CompanyInNumbersOptions {
  return { ...COMPANY_IN_NUMBERS_DEFAULTS, ...options };
}
