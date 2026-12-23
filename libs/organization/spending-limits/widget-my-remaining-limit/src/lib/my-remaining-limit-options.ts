/** What a market can choose about this widget. */
export interface MyRemainingLimitOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const MY_REMAINING_LIMIT_DEFAULTS: MyRemainingLimitOptions = {
  title: 'Your limit left',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readMyRemainingLimitOptions(
  options: Partial<MyRemainingLimitOptions> = {},
): MyRemainingLimitOptions {
  return { ...MY_REMAINING_LIMIT_DEFAULTS, ...options };
}
