/** What a market can choose about this widget. */
export interface BeforeAndAfterOptions {
  readonly title: string;
  readonly attribute: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const BEFORE_AND_AFTER_DEFAULTS: BeforeAndAfterOptions = {
  title: 'Before and after',
  attribute: 'restoration-pictures',
  whenEmpty: 'hide',
};

/** Fills the gaps. */
export function readBeforeAndAfterOptions(
  options: Partial<BeforeAndAfterOptions> = {},
): BeforeAndAfterOptions {
  return { ...BEFORE_AND_AFTER_DEFAULTS, ...options };
}
