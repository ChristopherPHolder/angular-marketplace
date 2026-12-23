/** What a market can choose about this widget. */
export interface CleaningQueueOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const CLEANING_QUEUE_DEFAULTS: CleaningQueueOptions = {
  title: 'To be cleaned',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readCleaningQueueOptions(
  options: Partial<CleaningQueueOptions> = {},
): CleaningQueueOptions {
  const chosen = { ...CLEANING_QUEUE_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
