/** What a market can choose about this widget. */
export interface FloorCoverageOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const FLOOR_COVERAGE_DEFAULTS: FloorCoverageOptions = {
  title: 'Items with a floor',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readFloorCoverageOptions(
  options: Partial<FloorCoverageOptions> = {},
): FloorCoverageOptions {
  return { ...FLOOR_COVERAGE_DEFAULTS, ...options };
}
