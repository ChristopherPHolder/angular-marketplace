/** What a market can choose about this widget. */
export interface SampleRequestOptions {
  readonly title: string;
  readonly text: string;
  readonly submit: string;
  readonly thanks: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const SAMPLE_REQUEST_DEFAULTS: SampleRequestOptions = {
  title: 'Get a sample',
  text: 'A sample costs nothing but the postage.',
  submit: 'Send me one',
  thanks: 'The sample is on the list',
  whenEmpty: 'hide',
};

/** Fills the gaps. */
export function readSampleRequestOptions(
  options: Partial<SampleRequestOptions> = {},
): SampleRequestOptions {
  return { ...SAMPLE_REQUEST_DEFAULTS, ...options };
}
