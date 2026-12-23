/** What a market can choose about this widget. */
export interface MyUsualItemsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const MY_USUAL_ITEMS_DEFAULTS: MyUsualItemsOptions = {
  title: 'My usual items',
  count: 8,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readMyUsualItemsOptions(
  options: Partial<MyUsualItemsOptions> = {},
): MyUsualItemsOptions {
  const chosen = { ...MY_USUAL_ITEMS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
