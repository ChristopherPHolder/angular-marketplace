/** What a market can choose about this widget. */
export interface DisputedFiguresOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const DISPUTED_FIGURES_DEFAULTS: DisputedFiguresOptions = {
  title: 'Disputed figures',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readDisputedFiguresOptions(
  options: Partial<DisputedFiguresOptions> = {},
): DisputedFiguresOptions {
  const chosen = { ...DISPUTED_FIGURES_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
