/** What a market can choose about this widget. */
export interface RentalPriceOptions {
  readonly title: string;
  /** Whether people see what they leave until it is back. */
  readonly showDeposit: boolean;
}

export function readRentalPriceOptions(
  options: Partial<RentalPriceOptions> = {},
): RentalPriceOptions {
  return { title: 'What it costs to borrow it', showDeposit: true, ...options };
}
