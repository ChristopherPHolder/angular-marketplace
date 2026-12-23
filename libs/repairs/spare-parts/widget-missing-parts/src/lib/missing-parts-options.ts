/** What a market can choose about this widget. */
export interface MissingPartsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const MISSING_PARTS_DEFAULTS: MissingPartsOptions = {
  title: 'Missing parts',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readMissingPartsOptions(
  options: Partial<MissingPartsOptions> = {},
): MissingPartsOptions {
  const chosen = { ...MISSING_PARTS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
