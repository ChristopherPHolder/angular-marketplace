/** What a market can choose about this widget. */
export interface DealTemperatureOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const DEAL_TEMPERATURE_DEFAULTS: DealTemperatureOptions = {
  title: 'Where the deals stand',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readDealTemperatureOptions(
  options: Partial<DealTemperatureOptions> = {},
): DealTemperatureOptions {
  const chosen = { ...DEAL_TEMPERATURE_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}
