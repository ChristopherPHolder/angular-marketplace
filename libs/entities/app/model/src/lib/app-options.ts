/** One of a few answers. The label is in English, for the `text` pipe. */
export interface AppOption<Value extends string = string> {
  readonly value: Value;
  readonly label: string;
  /** The tone of its badge. */
  readonly tone: 'neutral' | 'primary' | 'success' | 'warning' | 'danger';
}

export type AppStatus = 'draft' | 'review' | 'live' | 'rejected' | 'paused';

/** In the order things usually go. */
export const APP_STATUSES: readonly AppOption<AppStatus>[] = [
  { value: 'draft', label: 'Draft', tone: 'neutral' },
  { value: 'review', label: 'In review', tone: 'warning' },
  { value: 'live', label: 'In the store', tone: 'success' },
  { value: 'rejected', label: 'Sent back', tone: 'danger' },
  { value: 'paused', label: 'Taken out', tone: 'neutral' },
];

export type AppCategory =
  | 'shipping'
  | 'accounting'
  | 'marketing'
  | 'support'
  | 'stock'
  | 'design';

export const APP_CATEGORY_OPTIONS: readonly AppOption<AppCategory>[] = [
  { value: 'shipping', label: 'Shipping', tone: 'neutral' },
  { value: 'accounting', label: 'Accounting', tone: 'neutral' },
  { value: 'marketing', label: 'Marketing', tone: 'neutral' },
  { value: 'support', label: 'Support', tone: 'neutral' },
  { value: 'stock', label: 'Stock', tone: 'neutral' },
  { value: 'design', label: 'Design', tone: 'neutral' },
];

export type AppPricing = 'free' | 'monthly' | 'usage';

export const APP_PRICING_OPTIONS: readonly AppOption<AppPricing>[] = [
  { value: 'free', label: 'Free', tone: 'success' },
  { value: 'monthly', label: 'Every month', tone: 'neutral' },
  { value: 'usage', label: 'By use', tone: 'neutral' },
];

/** How to show an answer: `appOption(APP_STATUSES, app.status)`. */
export function appOption<Value extends string>(
  options: readonly AppOption<Value>[],
  value: Value,
): AppOption<Value> {
  return (
    options.find((option) => option.value === value) ?? {
      value,
      label: value,
      tone: 'neutral',
    }
  );
}
