/** What a market can choose about this widget. */
export interface WaitingVisitorsOptions {
  readonly title: string;
  readonly text: string;
  readonly link: string;
  readonly path: string;
  readonly canClose: boolean;
}

export const WAITING_VISITORS_DEFAULTS: WaitingVisitorsOptions = {
  title: 'A queue may be needed',
  text: 'Set a queue before a launch that many people wait for.',
  link: 'Set up the queue',
  path: 'merchandising/launch-control',
  canClose: true,
};

/** Fills the gaps. */
export function readWaitingVisitorsOptions(
  options: Partial<WaitingVisitorsOptions> = {},
): WaitingVisitorsOptions {
  return { ...WAITING_VISITORS_DEFAULTS, ...options };
}
