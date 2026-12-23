/** What a market can choose about this widget. */
export interface SamplePagesOptions {
  readonly title: string;
  readonly attribute: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const SAMPLE_PAGES_DEFAULTS: SamplePagesOptions = {
  title: 'Look inside',
  attribute: 'sample-pages',
  whenEmpty: 'hide',
};

/** Fills the gaps. */
export function readSamplePagesOptions(
  options: Partial<SamplePagesOptions> = {},
): SamplePagesOptions {
  return { ...SAMPLE_PAGES_DEFAULTS, ...options };
}
