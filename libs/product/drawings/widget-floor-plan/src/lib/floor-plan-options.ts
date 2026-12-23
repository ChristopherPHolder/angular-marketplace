/** What a market can choose about this widget. */
export interface FloorPlanOptions {
  readonly title: string;
  readonly attribute: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const FLOOR_PLAN_DEFAULTS: FloorPlanOptions = {
  title: 'Floor plan',
  attribute: 'rooms',
  whenEmpty: 'hide',
};

/** Fills the gaps. */
export function readFloorPlanOptions(
  options: Partial<FloorPlanOptions> = {},
): FloorPlanOptions {
  return { ...FLOOR_PLAN_DEFAULTS, ...options };
}
