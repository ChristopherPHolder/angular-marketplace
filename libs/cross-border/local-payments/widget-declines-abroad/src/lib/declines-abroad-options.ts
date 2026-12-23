/** What a market can choose about this widget. */
export interface DeclinesAbroadOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const DECLINES_ABROAD_DEFAULTS: DeclinesAbroadOptions = {
  title: 'Declined abroad',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readDeclinesAbroadOptions(
  options: Partial<DeclinesAbroadOptions> = {},
): DeclinesAbroadOptions {
  const chosen = { ...DECLINES_ABROAD_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
