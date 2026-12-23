/** One line in the studio. */
export interface ShopPoliciesTopic {
  readonly title: string;
  readonly text: string;
}

/** What a market can choose about this widget. */
export interface ShopPoliciesOptions {
  readonly title: string;
  readonly topics: readonly ShopPoliciesTopic[];
}

export const SHOP_POLICIES_DEFAULTS: ShopPoliciesOptions = {
  title: 'Shop policies',
  topics: [
    {
      title: 'Returns',
      text: 'Within fourteen days, for any reason.',
    },
    {
      title: 'Delivery',
      text: 'Within three working days.',
    },
    {
      title: 'Payment',
      text: 'By card, transfer or on pickup.',
    },
  ],
};

/** Fills the gaps. */
export function readShopPoliciesOptions(
  options: Partial<ShopPoliciesOptions> = {},
): ShopPoliciesOptions {
  return { ...SHOP_POLICIES_DEFAULTS, ...options };
}
