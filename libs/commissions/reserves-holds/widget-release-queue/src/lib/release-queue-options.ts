/** What a market can choose about this widget. */
export interface ReleaseQueueOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const RELEASE_QUEUE_DEFAULTS: ReleaseQueueOptions = {
  title: 'Release queue',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readReleaseQueueOptions(
  options: Partial<ReleaseQueueOptions> = {},
): ReleaseQueueOptions {
  const chosen = { ...RELEASE_QUEUE_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
