/** What a market can choose about this widget. */
export interface QuarantineOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const QUARANTINE_DEFAULTS: QuarantineOptions = {
  title: 'Quarantine moves',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readQuarantineOptions(
  options: Partial<QuarantineOptions> = {},
): QuarantineOptions {
  const chosen = { ...QUARANTINE_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
