/** What a market can choose about this widget. */
export interface UnusedFieldsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const UNUSED_FIELDS_DEFAULTS: UnusedFieldsOptions = {
  title: 'Forms not in use',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readUnusedFieldsOptions(
  options: Partial<UnusedFieldsOptions> = {},
): UnusedFieldsOptions {
  const chosen = { ...UNUSED_FIELDS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
