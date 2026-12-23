/** What a market can choose about this widget. */
export interface RespondByOptions {
  readonly title: string;
  readonly link: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const RESPOND_BY_DEFAULTS: RespondByOptions = {
  title: 'Respond by',
  link: 'Have a look',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readRespondByOptions(
  options: Partial<RespondByOptions> = {},
): RespondByOptions {
  return { ...RESPOND_BY_DEFAULTS, ...options };
}
