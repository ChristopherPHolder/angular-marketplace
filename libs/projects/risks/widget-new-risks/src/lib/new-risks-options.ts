/** What a market can choose about this widget. */
export interface NewRisksOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const NEW_RISKS_DEFAULTS: NewRisksOptions = {
  title: 'New risks',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readNewRisksOptions(
  options: Partial<NewRisksOptions> = {},
): NewRisksOptions {
  const chosen = { ...NEW_RISKS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
