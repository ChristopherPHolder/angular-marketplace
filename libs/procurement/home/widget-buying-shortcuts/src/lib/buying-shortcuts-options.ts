/** One line in the studio. */
export interface BuyingShortcutsThing {
  readonly name: string;
  readonly text: string;
}

/** What a market can choose about this widget. */
export interface BuyingShortcutsOptions {
  readonly title: string;
  readonly rows: readonly BuyingShortcutsThing[];
}

export const BUYING_SHORTCUTS_DEFAULTS: BuyingShortcutsOptions = {
  title: 'Buying shortcuts',
  rows: [
    {
      name: 'Order from a purchase list',
      text: 'Fastest for things bought again',
    },
    {
      name: 'Search the hosted catalogs',
      text: 'Agreed prices, no approval below the limit',
    },
    {
      name: 'Ask through buyer intake',
      text: 'For what no catalog has',
    },
  ],
};

/** Fills the gaps. */
export function readBuyingShortcutsOptions(
  options: Partial<BuyingShortcutsOptions> = {},
): BuyingShortcutsOptions {
  return { ...BUYING_SHORTCUTS_DEFAULTS, ...options };
}
