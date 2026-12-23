/** What a market can choose about this widget. */
export interface SampleProgressOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const SAMPLE_PROGRESS_DEFAULTS: SampleProgressOptions = {
  title: 'Tests finished',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readSampleProgressOptions(
  options: Partial<SampleProgressOptions> = {},
): SampleProgressOptions {
  return { ...SAMPLE_PROGRESS_DEFAULTS, ...options };
}
