/** What a market can choose about this widget. */
export interface UnusualActivityOptions {
  readonly title: string;
  readonly text: string;
  readonly link: string;
  readonly path: string;
  readonly canClose: boolean;
}

export const UNUSUAL_ACTIVITY_DEFAULTS: UnusualActivityOptions = {
  title: 'Unusual redemptions',
  text: 'Look at redemptions that came in unusually fast.',
  link: 'Check redemptions',
  path: 'rewards/redemptions',
  canClose: true,
};

/** Fills the gaps. */
export function readUnusualActivityOptions(
  options: Partial<UnusualActivityOptions> = {},
): UnusualActivityOptions {
  return { ...UNUSUAL_ACTIVITY_DEFAULTS, ...options };
}
