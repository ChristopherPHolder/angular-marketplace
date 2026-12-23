/** What a market can choose about this widget. */
export interface ReorderInOneStepOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const REORDER_IN_ONE_STEP_DEFAULTS: ReorderInOneStepOptions = {
  title: 'Order it again',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readReorderInOneStepOptions(
  options: Partial<ReorderInOneStepOptions> = {},
): ReorderInOneStepOptions {
  return { ...REORDER_IN_ONE_STEP_DEFAULTS, ...options };
}
