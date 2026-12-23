/** One of a few answers. The label is in English, for the `text` pipe. */
export interface CompanyOption<Value extends string = string> {
  readonly value: Value;
  readonly label: string;
  /** The tone of its badge. */
  readonly tone: 'neutral' | 'primary' | 'success' | 'warning' | 'danger';
}

export type CompanyStatus = 'prospect' | 'active' | 'paused' | 'ended';

/** In the order things usually go. */
export const COMPANY_STATUSES: readonly CompanyOption<CompanyStatus>[] = [
  { value: 'prospect', label: 'Nothing agreed yet', tone: 'primary' },
  { value: 'active', label: 'Active', tone: 'success' },
  { value: 'paused', label: 'Quiet for now', tone: 'warning' },
  { value: 'ended', label: 'Ended', tone: 'neutral' },
];

export type CompanyIndustry =
  | 'health'
  | 'education'
  | 'hospitality'
  | 'building'
  | 'retail'
  | 'office';

export const COMPANY_INDUSTRY_OPTIONS: readonly CompanyOption<CompanyIndustry>[] =
  [
    { value: 'health', label: 'Health', tone: 'neutral' },
    { value: 'education', label: 'Education', tone: 'neutral' },
    { value: 'hospitality', label: 'Hotels and food', tone: 'neutral' },
    { value: 'building', label: 'Building', tone: 'neutral' },
    { value: 'retail', label: 'Retail', tone: 'neutral' },
    { value: 'office', label: 'Office', tone: 'neutral' },
  ];

/** How to show an answer: `companyOption(COMPANY_STATUSES, company.status)`. */
export function companyOption<Value extends string>(
  options: readonly CompanyOption<Value>[],
  value: Value,
): CompanyOption<Value> {
  return (
    options.find((option) => option.value === value) ?? {
      value,
      label: value,
      tone: 'neutral',
    }
  );
}
