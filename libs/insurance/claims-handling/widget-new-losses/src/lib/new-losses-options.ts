/** What a market can choose about this widget. */
export interface NewLossesOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const NEW_LOSSES_DEFAULTS: NewLossesOptions = {
  title: 'New losses',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readNewLossesOptions(
  options: Partial<NewLossesOptions> = {},
): NewLossesOptions {
  const chosen = { ...NEW_LOSSES_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
