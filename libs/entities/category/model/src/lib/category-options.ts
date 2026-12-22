/** One of a few answers. The label is in English, for the `text` pipe. */
export interface CategoryOption<Value extends string = string> {
  readonly value: Value;
  readonly label: string;
  /** The tone of its badge. */
  readonly tone: 'neutral' | 'primary' | 'success' | 'warning' | 'danger';
}

export type CategoryStatus = 'visible' | 'hidden';

/** In the order things usually go. */
export const CATEGORY_STATUSES: readonly CategoryOption<CategoryStatus>[] = [
  { value: 'visible', label: 'Visible', tone: 'success' },
  { value: 'hidden', label: 'Hidden', tone: 'neutral' },
];

/** How to show an answer: `categoryOption(CATEGORY_STATUSES, category.status)`. */
export function categoryOption<Value extends string>(
  options: readonly CategoryOption<Value>[],
  value: Value,
): CategoryOption<Value> {
  return (
    options.find((option) => option.value === value) ?? {
      value,
      label: value,
      tone: 'neutral',
    }
  );
}
