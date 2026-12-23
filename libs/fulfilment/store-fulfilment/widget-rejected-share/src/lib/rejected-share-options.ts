/** What a market can choose about this widget. */
export interface RejectedShareOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const REJECTED_SHARE_DEFAULTS: RejectedShareOptions = {
  title: 'Orders turned down',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readRejectedShareOptions(
  options: Partial<RejectedShareOptions> = {},
): RejectedShareOptions {
  return { ...REJECTED_SHARE_DEFAULTS, ...options };
}
