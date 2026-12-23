/** What a market can choose about this widget. */
export interface RetentionGridOptions {
  readonly title: string;
  readonly metric: 'returning' | 'sign-ups';
  readonly period: 'last-7-days' | 'last-30-days' | 'last-90-days';
}

export const RETENTION_GRID_DEFAULTS: RetentionGridOptions = {
  title: 'Coming back',
  metric: 'returning',
  period: 'last-30-days',
};

/** Fills the gaps. */
export function readRetentionGridOptions(
  options: Partial<RetentionGridOptions> = {},
): RetentionGridOptions {
  return { ...RETENTION_GRID_DEFAULTS, ...options };
}
