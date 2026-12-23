/** What a market can choose about this widget. */
export interface OpenIncidentsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const OPEN_INCIDENTS_DEFAULTS: OpenIncidentsOptions = {
  title: 'Open incidents',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readOpenIncidentsOptions(
  options: Partial<OpenIncidentsOptions> = {},
): OpenIncidentsOptions {
  const chosen = { ...OPEN_INCIDENTS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
