/** What a market can choose about this widget. */
export interface CloseUpOptions {
  readonly title: string;
  readonly attribute: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const CLOSE_UP_DEFAULTS: CloseUpOptions = {
  title: 'Up close',
  attribute: 'close-ups',
  whenEmpty: 'hide',
};

/** Fills the gaps. */
export function readCloseUpOptions(
  options: Partial<CloseUpOptions> = {},
): CloseUpOptions {
  return { ...CLOSE_UP_DEFAULTS, ...options };
}
