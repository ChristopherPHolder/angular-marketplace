/** What a market can choose about this widget. */
export interface RetentionOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const RETENTION_DEFAULTS: RetentionOptions = {
  title: 'Covers kept',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readRetentionOptions(
  options: Partial<RetentionOptions> = {},
): RetentionOptions {
  return { ...RETENTION_DEFAULTS, ...options };
}
