/** What a market can choose about this widget. */
export interface DealOfTheDayOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const DEAL_OF_THE_DAY_DEFAULTS: DealOfTheDayOptions = {
  title: 'Deal of the day',
  whenEmpty: 'hide',
};

/** Fills the gaps. */
export function readDealOfTheDayOptions(
  options: Partial<DealOfTheDayOptions> = {},
): DealOfTheDayOptions {
  return { ...DEAL_OF_THE_DAY_DEFAULTS, ...options };
}
