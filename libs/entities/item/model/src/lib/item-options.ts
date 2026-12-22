/** One of a few answers. The label is in English, for the `text` pipe. */
export interface ItemOption<Value extends string = string> {
  readonly value: Value;
  readonly label: string;
  /** The tone of its badge. */
  readonly tone: 'neutral' | 'primary' | 'success' | 'warning' | 'danger';
}

export type ItemStatus = 'draft' | 'review' | 'approved' | 'retired';

/** In the order things usually go. */
export const ITEM_STATUSES: readonly ItemOption<ItemStatus>[] = [
  { value: 'draft', label: 'Draft', tone: 'neutral' },
  { value: 'review', label: 'To approve', tone: 'warning' },
  { value: 'approved', label: 'Approved', tone: 'success' },
  { value: 'retired', label: 'No longer sold', tone: 'neutral' },
];

export type ItemKind = 'single' | 'set' | 'part';

export const ITEM_KIND_OPTIONS: readonly ItemOption<ItemKind>[] = [
  { value: 'single', label: 'Single item', tone: 'primary' },
  { value: 'set', label: 'Set', tone: 'success' },
  { value: 'part', label: 'Spare part', tone: 'neutral' },
];

/** How to show an answer: `itemOption(ITEM_STATUSES, item.status)`. */
export function itemOption<Value extends string>(
  options: readonly ItemOption<Value>[],
  value: Value,
): ItemOption<Value> {
  return (
    options.find((option) => option.value === value) ?? {
      value,
      label: value,
      tone: 'neutral',
    }
  );
}
