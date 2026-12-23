/** What a market can choose about this widget. */
export interface QueueAgeOptions {
  readonly title: string;
  readonly link: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const QUEUE_AGE_DEFAULTS: QueueAgeOptions = {
  title: 'Oldest in the queue',
  link: 'Open the queue',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readQueueAgeOptions(
  options: Partial<QueueAgeOptions> = {},
): QueueAgeOptions {
  return { ...QUEUE_AGE_DEFAULTS, ...options };
}
