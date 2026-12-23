/** What a market can choose about this widget. */
export interface MyPurchaseRequestsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const MY_PURCHASE_REQUESTS_DEFAULTS: MyPurchaseRequestsOptions = {
  title: 'My purchase requests',
  count: 5,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readMyPurchaseRequestsOptions(
  options: Partial<MyPurchaseRequestsOptions> = {},
): MyPurchaseRequestsOptions {
  const chosen = { ...MY_PURCHASE_REQUESTS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
