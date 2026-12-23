/** What a market can choose about this widget. */
export interface MyBrandsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const MY_BRANDS_DEFAULTS: MyBrandsOptions = {
  title: 'Brand owners',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readMyBrandsOptions(
  options: Partial<MyBrandsOptions> = {},
): MyBrandsOptions {
  const chosen = { ...MY_BRANDS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
