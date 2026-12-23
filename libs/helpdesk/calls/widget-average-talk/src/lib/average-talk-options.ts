/** What a market can choose about this widget. */
export interface AverageTalkOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const AVERAGE_TALK_DEFAULTS: AverageTalkOptions = {
  title: 'Calls by kind',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readAverageTalkOptions(
  options: Partial<AverageTalkOptions> = {},
): AverageTalkOptions {
  const chosen = { ...AVERAGE_TALK_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}
