/** What a market can choose about this widget. */
export interface DueSettlementsOptions {
  readonly title: string;
  readonly link: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const DUE_SETTLEMENTS_DEFAULTS: DueSettlementsOptions = {
  title: 'Next settlement',
  link: 'See the payout',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readDueSettlementsOptions(
  options: Partial<DueSettlementsOptions> = {},
): DueSettlementsOptions {
  return { ...DUE_SETTLEMENTS_DEFAULTS, ...options };
}
