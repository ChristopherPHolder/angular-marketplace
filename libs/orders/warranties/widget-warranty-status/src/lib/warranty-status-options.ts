/** One level, and what it means. */
export interface WarrantyStatusLevel {
  readonly name: string;
  readonly text: string;
  readonly from: number;
}

/** What a market can choose about this widget. */
export interface WarrantyStatusOptions {
  readonly title: string;
  readonly levels: readonly WarrantyStatusLevel[];
  readonly whenEmpty: 'hide' | 'say';
}

export const WARRANTY_STATUS_DEFAULTS: WarrantyStatusOptions = {
  title: 'Your warranty',
  levels: [
    {
      name: 'Over',
      text: 'The two years are over. A workshop may still help',
      from: 0,
    },
    {
      name: 'Nearly over',
      text: 'Look it over now, and tell us when something is wrong',
      from: 1,
    },
    {
      name: 'Covered',
      text: 'When it breaks, the seller repairs it or sends a new one',
      from: 4,
    },
  ],
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readWarrantyStatusOptions(
  options: Partial<WarrantyStatusOptions> = {},
): WarrantyStatusOptions {
  return { ...WARRANTY_STATUS_DEFAULTS, ...options };
}
