/** What a market can choose about this widget. */
export interface SoldOutShareOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const SOLD_OUT_SHARE_DEFAULTS: SoldOutShareOptions = {
  title: 'Seasons still selling',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readSoldOutShareOptions(
  options: Partial<SoldOutShareOptions> = {},
): SoldOutShareOptions {
  return { ...SOLD_OUT_SHARE_DEFAULTS, ...options };
}
