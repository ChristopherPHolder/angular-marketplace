/** What a market can choose about this widget. */
export interface ReadinessOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const READINESS_DEFAULTS: ReadinessOptions = {
  title: 'Markets ready',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readReadinessOptions(
  options: Partial<ReadinessOptions> = {},
): ReadinessOptions {
  return { ...READINESS_DEFAULTS, ...options };
}
