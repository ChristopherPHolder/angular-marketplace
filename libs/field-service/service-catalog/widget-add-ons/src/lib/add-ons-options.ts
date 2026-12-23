/** What a market can choose about this widget. */
export interface AddOnsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const ADD_ONS_DEFAULTS: AddOnsOptions = {
  title: 'Add-ons',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readAddOnsOptions(
  options: Partial<AddOnsOptions> = {},
): AddOnsOptions {
  const chosen = { ...ADD_ONS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
