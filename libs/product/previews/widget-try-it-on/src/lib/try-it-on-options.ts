/** What a market can choose about this widget. */
export interface TryItOnOptions {
  readonly title: string;
  readonly text: string;
  readonly submit: string;
  readonly thanks: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const TRY_IT_ON_DEFAULTS: TryItOnOptions = {
  title: 'Try it first',
  text: 'Name a day, and the seller says when you can try it.',
  submit: 'Ask to try it',
  thanks: 'The seller answers soon',
  whenEmpty: 'hide',
};

/** Fills the gaps. */
export function readTryItOnOptions(
  options: Partial<TryItOnOptions> = {},
): TryItOnOptions {
  return { ...TRY_IT_ON_DEFAULTS, ...options };
}
