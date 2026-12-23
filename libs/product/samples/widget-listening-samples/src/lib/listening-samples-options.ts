/** What a market can choose about this widget. */
export interface ListeningSamplesOptions {
  readonly title: string;
  readonly attribute: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const LISTENING_SAMPLES_DEFAULTS: ListeningSamplesOptions = {
  title: 'Listen first',
  attribute: 'listening-samples',
  whenEmpty: 'hide',
};

/** Fills the gaps. */
export function readListeningSamplesOptions(
  options: Partial<ListeningSamplesOptions> = {},
): ListeningSamplesOptions {
  return { ...LISTENING_SAMPLES_DEFAULTS, ...options };
}
