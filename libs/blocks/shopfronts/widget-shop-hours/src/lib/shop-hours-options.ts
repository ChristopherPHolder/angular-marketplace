/** One line in the studio. */
export interface ShopHoursRecord {
  readonly days: string;
  readonly hours: string;
}

/** What a market can choose about this widget. */
export interface ShopHoursOptions {
  readonly title: string;
  readonly rows: readonly ShopHoursRecord[];
}

export const SHOP_HOURS_DEFAULTS: ShopHoursOptions = {
  title: 'Opening hours',
  rows: [
    {
      days: 'Monday to Friday',
      hours: '09:00 to 18:00',
    },
    {
      days: 'Saturday',
      hours: '10:00 to 14:00',
    },
    {
      days: 'Sunday',
      hours: 'Closed',
    },
  ],
};

/** Fills the gaps. */
export function readShopHoursOptions(
  options: Partial<ShopHoursOptions> = {},
): ShopHoursOptions {
  return { ...SHOP_HOURS_DEFAULTS, ...options };
}
