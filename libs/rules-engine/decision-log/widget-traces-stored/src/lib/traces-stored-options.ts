/** What a market can choose about this widget. */
export interface TracesStoredOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const TRACES_STORED_DEFAULTS: TracesStoredOptions = {
  title: 'Traces kept',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readTracesStoredOptions(
  options: Partial<TracesStoredOptions> = {},
): TracesStoredOptions {
  return { ...TRACES_STORED_DEFAULTS, ...options };
}
