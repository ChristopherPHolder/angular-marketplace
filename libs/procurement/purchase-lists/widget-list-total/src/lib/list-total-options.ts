/** What a market can choose about this widget. */
export interface ListTotalOptions {
  readonly title: string;
  readonly items: number;
  readonly price: number;
}

export const LIST_TOTAL_DEFAULTS: ListTotalOptions = {
  title: 'What the list comes to',
  items: 12,
  price: 24,
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readListTotalOptions(
  options: Partial<ListTotalOptions> = {},
): ListTotalOptions {
  const chosen = { ...LIST_TOTAL_DEFAULTS, ...options };
  return {
    ...chosen,
    items: Math.min(200, Math.max(1, chosen.items)),
    price: Math.min(5000, Math.max(1, chosen.price)),
  };
}
