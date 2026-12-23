/** What a market can choose about this widget. */
export interface TopDefectOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const TOP_DEFECT_DEFAULTS: TopDefectOptions = {
  title: 'Defects by area',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readTopDefectOptions(
  options: Partial<TopDefectOptions> = {},
): TopDefectOptions {
  const chosen = { ...TOP_DEFECT_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}
