/** What a market can choose about this widget. */
export interface LabelsThisWeekOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const LABELS_THIS_WEEK_DEFAULTS: LabelsThisWeekOptions = {
  title: 'Return labels',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readLabelsThisWeekOptions(
  options: Partial<LabelsThisWeekOptions> = {},
): LabelsThisWeekOptions {
  const chosen = { ...LABELS_THIS_WEEK_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
