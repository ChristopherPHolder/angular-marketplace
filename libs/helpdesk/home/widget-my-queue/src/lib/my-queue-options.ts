/** What a market can choose about this widget. */
export interface MyQueueOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const MY_QUEUE_DEFAULTS: MyQueueOptions = {
  title: 'My queue',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readMyQueueOptions(
  options: Partial<MyQueueOptions> = {},
): MyQueueOptions {
  const chosen = { ...MY_QUEUE_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
