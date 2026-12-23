/** What a market can choose about this widget. */
export interface MyOpenPurchasesOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const MY_OPEN_PURCHASES_DEFAULTS: MyOpenPurchasesOptions = {
  title: 'My open purchases',
  count: 5,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readMyOpenPurchasesOptions(
  options: Partial<MyOpenPurchasesOptions> = {},
): MyOpenPurchasesOptions {
  const chosen = { ...MY_OPEN_PURCHASES_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
