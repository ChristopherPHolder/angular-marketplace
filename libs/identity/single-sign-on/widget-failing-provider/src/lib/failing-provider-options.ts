/** What a market can choose about this widget. */
export interface FailingProviderOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const FAILING_PROVIDER_DEFAULTS: FailingProviderOptions = {
  title: 'Failing providers',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readFailingProviderOptions(
  options: Partial<FailingProviderOptions> = {},
): FailingProviderOptions {
  const chosen = { ...FAILING_PROVIDER_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
