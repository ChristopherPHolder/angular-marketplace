/** What a market can choose about this widget. */
export interface DockQueueOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const DOCK_QUEUE_DEFAULTS: DockQueueOptions = {
  title: 'Dock queue',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readDockQueueOptions(
  options: Partial<DockQueueOptions> = {},
): DockQueueOptions {
  const chosen = { ...DOCK_QUEUE_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
