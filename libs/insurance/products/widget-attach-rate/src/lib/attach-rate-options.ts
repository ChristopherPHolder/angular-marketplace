/** What a market can choose about this widget. */
export interface AttachRateOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const ATTACH_RATE_DEFAULTS: AttachRateOptions = {
  title: 'Covers added at checkout',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readAttachRateOptions(
  options: Partial<AttachRateOptions> = {},
): AttachRateOptions {
  return { ...ATTACH_RATE_DEFAULTS, ...options };
}
