/** What a market can choose about this widget. */
export interface ChannelChartOptions {
  readonly title: string;
  readonly period: 'last-7-days' | 'last-30-days' | 'last-90-days';
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const CHANNEL_CHART_DEFAULTS: ChannelChartOptions = {
  title: 'Where people come from',
  period: 'last-30-days',
  count: 5,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readChannelChartOptions(
  options: Partial<ChannelChartOptions> = {},
): ChannelChartOptions {
  const chosen = { ...CHANNEL_CHART_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}
