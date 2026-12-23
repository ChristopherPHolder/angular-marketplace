/** What a market can choose about this widget. */
export interface DeclinedShareOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const DECLINED_SHARE_DEFAULTS: DeclinedShareOptions = {
  title: 'Declined risks',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readDeclinedShareOptions(
  options: Partial<DeclinedShareOptions> = {},
): DeclinedShareOptions {
  return { ...DECLINED_SHARE_DEFAULTS, ...options };
}
