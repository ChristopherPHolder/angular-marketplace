/** What a market can choose about this widget. */
export interface AutoMappedOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const AUTO_MAPPED_DEFAULTS: AutoMappedOptions = {
  title: 'Rules that match most',
  count: 5,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readAutoMappedOptions(
  options: Partial<AutoMappedOptions> = {},
): AutoMappedOptions {
  const chosen = { ...AUTO_MAPPED_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
