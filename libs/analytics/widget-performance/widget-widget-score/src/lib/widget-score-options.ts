/** What a market can choose about this widget. */
export interface WidgetScoreOptions {
  readonly title: string;
  readonly period: 'last-7-days' | 'last-30-days' | 'last-90-days';
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const WIDGET_SCORE_DEFAULTS: WidgetScoreOptions = {
  title: 'Most seen widgets',
  period: 'last-30-days',
  count: 5,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readWidgetScoreOptions(
  options: Partial<WidgetScoreOptions> = {},
): WidgetScoreOptions {
  const chosen = { ...WIDGET_SCORE_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}
