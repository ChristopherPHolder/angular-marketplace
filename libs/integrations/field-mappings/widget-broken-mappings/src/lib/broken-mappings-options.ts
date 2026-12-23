/** What a market can choose about this widget. */
export interface BrokenMappingsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const BROKEN_MAPPINGS_DEFAULTS: BrokenMappingsOptions = {
  title: 'Broken mappings',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readBrokenMappingsOptions(
  options: Partial<BrokenMappingsOptions> = {},
): BrokenMappingsOptions {
  const chosen = { ...BROKEN_MAPPINGS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
