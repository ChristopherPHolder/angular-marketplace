/** What a market can choose about this widget. */
export interface SecretsAgeingOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const SECRETS_AGEING_DEFAULTS: SecretsAgeingOptions = {
  title: 'Secrets ageing',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readSecretsAgeingOptions(
  options: Partial<SecretsAgeingOptions> = {},
): SecretsAgeingOptions {
  const chosen = { ...SECRETS_AGEING_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
