/** What a market can choose about this widget. */
export interface NewFiguresOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const NEW_FIGURES_DEFAULTS: NewFiguresOptions = {
  title: 'New figures',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readNewFiguresOptions(
  options: Partial<NewFiguresOptions> = {},
): NewFiguresOptions {
  const chosen = { ...NEW_FIGURES_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
