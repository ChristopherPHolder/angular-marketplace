/** What a market can choose about this widget. */
export interface DealCountdownOptions {
  readonly title: string;
  readonly link: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const DEAL_COUNTDOWN_DEFAULTS: DealCountdownOptions = {
  title: 'Only for a while',
  link: 'See what is reduced',
  whenEmpty: 'hide',
};

/** Fills the gaps. */
export function readDealCountdownOptions(
  options: Partial<DealCountdownOptions> = {},
): DealCountdownOptions {
  return { ...DEAL_COUNTDOWN_DEFAULTS, ...options };
}
