/** What a market can choose about this widget. */
export interface TryARequestOptions {
  readonly title: string;
  readonly text: string;
  readonly submit: string;
  readonly thanks: string;
}

export const TRY_AREQUEST_DEFAULTS: TryARequestOptions = {
  title: 'Try a request',
  text: 'Calls in the sandbox change nothing for real.',
  submit: 'Send request',
  thanks: 'The request was sent',
};

/** Fills the gaps. */
export function readTryARequestOptions(
  options: Partial<TryARequestOptions> = {},
): TryARequestOptions {
  return { ...TRY_AREQUEST_DEFAULTS, ...options };
}
