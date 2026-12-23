/** What a market can choose about this widget. */
export interface OpenInvestigationsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const OPEN_INVESTIGATIONS_DEFAULTS: OpenInvestigationsOptions = {
  title: 'Open investigations',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readOpenInvestigationsOptions(
  options: Partial<OpenInvestigationsOptions> = {},
): OpenInvestigationsOptions {
  const chosen = { ...OPEN_INVESTIGATIONS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
