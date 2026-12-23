/** What a market can choose about this widget. */
export interface WhereItComesFromOptions {
  readonly title: string;
  readonly attribute: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const WHERE_IT_COMES_FROM_DEFAULTS: WhereItComesFromOptions = {
  title: 'Where it comes from',
  attribute: 'origin',
  whenEmpty: 'hide',
};

/** Fills the gaps. */
export function readWhereItComesFromOptions(
  options: Partial<WhereItComesFromOptions> = {},
): WhereItComesFromOptions {
  return { ...WHERE_IT_COMES_FROM_DEFAULTS, ...options };
}
