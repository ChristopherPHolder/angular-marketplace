/** One line in the studio. */
export interface FallbackUseFact {
  readonly name: string;
  readonly value: string;
  readonly note: string;
}

/** What a market can choose about this widget. */
export interface FallbackUseOptions {
  readonly title: string;
  readonly facts: readonly FallbackUseFact[];
}

export const FALLBACK_USE_DEFAULTS: FallbackUseOptions = {
  title: 'Fallback sign-ins',
  facts: [
    {
      name: 'Sign-ins through a provider',
      value: '92 %',
      note: 'Today',
    },
    {
      name: 'Sign-ins with a password',
      value: '8 %',
      note: 'As a fallback',
    },
    {
      name: 'Companies affected',
      value: '2',
      note: 'Their provider was slow',
    },
  ],
};

/** Fills the gaps. */
export function readFallbackUseOptions(
  options: Partial<FallbackUseOptions> = {},
): FallbackUseOptions {
  return { ...FALLBACK_USE_DEFAULTS, ...options };
}
