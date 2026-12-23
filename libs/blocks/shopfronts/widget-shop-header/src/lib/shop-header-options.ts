/** One line in the studio. */
export interface ShopHeaderTopic {
  readonly title: string;
  readonly text: string;
}

/** What a market can choose about this widget. */
export interface ShopHeaderOptions {
  readonly title: string;
  readonly topics: readonly ShopHeaderTopic[];
}

export const SHOP_HEADER_DEFAULTS: ShopHeaderOptions = {
  title: 'Welcome to our shop',
  topics: [
    {
      title: 'Who we are',
      text: 'A family workshop since 1998.',
    },
    {
      title: 'What we sell',
      text: 'Furniture, repaired and new.',
    },
  ],
};

/** Fills the gaps. */
export function readShopHeaderOptions(
  options: Partial<ShopHeaderOptions> = {},
): ShopHeaderOptions {
  return { ...SHOP_HEADER_DEFAULTS, ...options };
}
