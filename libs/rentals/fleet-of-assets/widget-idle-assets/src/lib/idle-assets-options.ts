/** What a market can choose about this widget. */
export interface IdleAssetsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const IDLE_ASSETS_DEFAULTS: IdleAssetsOptions = {
  title: 'Standing idle',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readIdleAssetsOptions(
  options: Partial<IdleAssetsOptions> = {},
): IdleAssetsOptions {
  const chosen = { ...IDLE_ASSETS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
