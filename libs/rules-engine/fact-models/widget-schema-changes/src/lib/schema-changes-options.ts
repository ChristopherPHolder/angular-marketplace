/** What a market can choose about this widget. */
export interface SchemaChangesOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const SCHEMA_CHANGES_DEFAULTS: SchemaChangesOptions = {
  title: 'Changed models',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readSchemaChangesOptions(
  options: Partial<SchemaChangesOptions> = {},
): SchemaChangesOptions {
  const chosen = { ...SCHEMA_CHANGES_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
