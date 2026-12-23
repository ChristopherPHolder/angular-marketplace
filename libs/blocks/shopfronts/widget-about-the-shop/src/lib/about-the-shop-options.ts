/** One line in the studio. */
export interface AboutTheShopTopic {
  readonly title: string;
  readonly text: string;
}

/** What a market can choose about this widget. */
export interface AboutTheShopOptions {
  readonly title: string;
  readonly topics: readonly AboutTheShopTopic[];
}

export const ABOUT_THE_SHOP_DEFAULTS: AboutTheShopOptions = {
  title: 'About the shop',
  topics: [
    {
      title: 'How it began',
      text: 'Two friends and a garage full of chairs.',
    },
    {
      title: 'What we stand for',
      text: 'Repair first, replace only when we must.',
    },
    {
      title: 'Where to find us',
      text: 'By the harbour, open on weekdays.',
    },
  ],
};

/** Fills the gaps. */
export function readAboutTheShopOptions(
  options: Partial<AboutTheShopOptions> = {},
): AboutTheShopOptions {
  return { ...ABOUT_THE_SHOP_DEFAULTS, ...options };
}
