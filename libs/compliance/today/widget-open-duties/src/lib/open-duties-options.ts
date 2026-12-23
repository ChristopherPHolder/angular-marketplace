/** What a market can choose about this widget. */
export interface OpenDutiesOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const OPEN_DUTIES_DEFAULTS: OpenDutiesOptions = {
  title: 'Open duties',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readOpenDutiesOptions(
  options: Partial<OpenDutiesOptions> = {},
): OpenDutiesOptions {
  const chosen = { ...OPEN_DUTIES_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
