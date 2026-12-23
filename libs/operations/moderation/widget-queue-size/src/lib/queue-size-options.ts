/** What a market can choose about this widget. */
export interface QueueSizeOptions {
  readonly title: string;
  /** After so many hours a listing has waited too long. */
  readonly tooLong: number;
}

export const QUEUE_SIZE_DEFAULTS: QueueSizeOptions = {
  title: 'Waiting for a look',
  tooLong: 24,
};

export function readQueueSizeOptions(
  options: Partial<QueueSizeOptions> = {},
): QueueSizeOptions {
  const chosen = { ...QUEUE_SIZE_DEFAULTS, ...options };
  return { ...chosen, tooLong: Math.min(720, Math.max(1, chosen.tooLong)) };
}
