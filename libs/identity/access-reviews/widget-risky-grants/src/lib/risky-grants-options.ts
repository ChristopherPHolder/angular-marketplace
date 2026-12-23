/** What a market can choose about this widget. */
export interface RiskyGrantsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const RISKY_GRANTS_DEFAULTS: RiskyGrantsOptions = {
  title: 'Risky grants',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readRiskyGrantsOptions(
  options: Partial<RiskyGrantsOptions> = {},
): RiskyGrantsOptions {
  const chosen = { ...RISKY_GRANTS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
