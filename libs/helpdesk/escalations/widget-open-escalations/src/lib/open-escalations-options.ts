/** What a market can choose about this widget. */
export interface OpenEscalationsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const OPEN_ESCALATIONS_DEFAULTS: OpenEscalationsOptions = {
  title: 'Open escalations',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readOpenEscalationsOptions(
  options: Partial<OpenEscalationsOptions> = {},
): OpenEscalationsOptions {
  const chosen = { ...OPEN_ESCALATIONS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
